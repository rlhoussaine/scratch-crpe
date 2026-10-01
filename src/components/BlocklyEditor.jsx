import * as Blockly from 'blockly/core'
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { registerBlocks } from '../blockly/blocks.js'
import { fromWorkspace } from '../blockly/convert.js'
import { registerDynamicCategories, scratchTheme, TOOLBOX } from '../blockly/toolbox.js'

registerBlocks()

/**
 * Éditeur de blocs (Blockly, rendu « zelos » proche de Scratch 3).
 * `initialState` est chargé à chaque changement de `loadKey`.
 */
const BlocklyEditor = forwardRef(function BlocklyEditor({ initialState, loadKey, onChange }, ref) {
  const hostRef = useRef(null)
  const wsRef = useRef(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    const ws = Blockly.inject(hostRef.current, {
      toolbox: TOOLBOX,
      media: `${import.meta.env.BASE_URL}blockly-media/`,
      renderer: 'zelos',
      theme: scratchTheme(),
      trashcan: true,
      sounds: false,
      zoom: { controls: true, wheel: false, startScale: 0.7, maxScale: 2, minScale: 0.3, scaleSpeed: 1.15 },
      move: { scrollbars: true, drag: true, wheel: true },
      grid: { spacing: 40, length: 2, colour: '#ddd', snap: false },
    })
    registerDynamicCategories(ws)
    wsRef.current = ws

    let timer = null
    const listener = (e) => {
      if (e.isUiEvent || ws.isDragging()) return
      clearTimeout(timer)
      timer = setTimeout(() => onChangeRef.current?.(ws), 150)
    }
    ws.addChangeListener(listener)

    const observer = new ResizeObserver(() => Blockly.svgResize(ws))
    observer.observe(hostRef.current)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      ws.dispose()
      wsRef.current = null
    }
  }, [])

  useEffect(() => {
    const ws = wsRef.current
    if (!ws || !initialState) return
    Blockly.Events.disable()
    try {
      ws.clear()
      Blockly.serialization.workspaces.load(initialState, ws)
      if (!initialState.__positioned) ws.cleanUp()
    } finally {
      Blockly.Events.enable()
    }
    ws.scrollCenter()
    ws.scroll(20, 20)
    onChangeRef.current?.(ws)
  }, [loadKey]) // eslint-disable-line react-hooks/exhaustive-deps

  useImperativeHandle(ref, () => ({
    getProgram: () => (wsRef.current ? fromWorkspace(wsRef.current) : { scripts: [] }),
    getState: () => (wsRef.current ? { ...Blockly.serialization.workspaces.save(wsRef.current), __positioned: true } : null),
    highlight: (id) => wsRef.current?.highlightBlock(id ?? null),
    showError: (id, message) => {
      const block = id && wsRef.current?.getBlockById(id)
      if (!block) return
      block.setWarningText(message)
      block.select()
    },
    clearErrors: () => {
      for (const b of wsRef.current?.getAllBlocks(false) ?? []) b.setWarningText(null)
    },
  }))

  return <div className="blockly-host" ref={hostRef} />
})

export default BlocklyEditor
