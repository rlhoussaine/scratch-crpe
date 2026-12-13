import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toBlocklyState } from '../blockly/convert.js'
import { execute, runToEnd, ScratchError, triggersOf } from '../engine/interpreter.js'
import { Stage as StageModel } from '../engine/stage.js'
import { exerciseBlocks, parseKeys, program, runOptions, verify, verifyKeys } from '../engine/verify.js'
import { collectHoles } from '../lang/ast.js'
import { formatProgram } from '../lang/format.js'
import { definedBlocks } from '../lang/parser.js'
import { storage } from '../storage.js'
import BlocklyEditor from './BlocklyEditor.jsx'
import RichText from './RichText.jsx'
import Stage from './Stage.jsx'

const SPEEDS = [
  { id: 'lent', label: 'Lent', delay: 350 },
  { id: 'normal', label: 'Normal', delay: 90 },
  { id: 'rapide', label: 'Rapide', delay: 12 },
  { id: 'instant', label: 'Instantané', delay: 0 },
]
const ZOOMS = [
  { id: 'auto', label: 'Ajuster à la figure' },
  { id: 1, label: 'Scène entière' },
  { id: 2, label: 'Zoom ×2' },
  { id: 4, label: 'Zoom ×4' },
]
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** Touche du clavier → nom de touche Scratch. */
const KEY_NAMES = { ArrowUp: 'flèche haut', ArrowDown: 'flèche bas', ArrowLeft: 'flèche gauche', ArrowRight: 'flèche droite', ' ': 'espace' }
const scratchKey = (e) => KEY_NAMES[e.key] ?? (e.key.length === 1 ? e.key.toLowerCase() : null)

/** Code d'un programme de l'énoncé, complété des blocs personnalisés qu'il appelle. */
export function loadableCode(exercise, programme) {
  const own = new Set(definedBlocks(programme.code))
  const extra = exercise.programmes.filter(
    (p) => p !== programme && definedBlocks(p.code).some((name) => !own.has(name) && programme.code.includes(name)),
  )
  return [...extra.map((p) => p.code), programme.code].join('\n\n')
}

/** Empreinte courte d'un texte (invalide les sauvegardes si le départ change). */
function fingerprint(text) {
  let h = 5381
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0
  return h.toString(36)
}

function stateFromCode(exercise, code) {
  return toBlocklyState(program(code, exerciseBlocks(exercise)))
}

/**
 * Atelier : éditeur de blocs + scène + commandes d'exécution et de vérification.
 * @param task { key, titre, consigne, code, atelier? }
 */
export default function Workshop({ exercise, task, onVerified, verified }) {
  const editorRef = useRef(null)
  const runToken = useRef(null)
  const stepResolver = useRef(null)
  const askRef = useRef(null)
  const stageRef = useRef(new StageModel())

  const atelier = useMemo(() => task.atelier ?? {}, [task])
  const opts = useMemo(() => runOptions(exercise, atelier), [exercise, atelier])
  const storageKey = `atelier:${task.key}:${fingerprint(task.code)}`
  const departText = useMemo(() => formatProgram(program(task.code, exerciseBlocks(exercise))), [task.code, exercise])

  const [loadKey, setLoadKey] = useState(0)
  const [initialState, setInitialState] = useState(null)
  const [snapshot, setSnapshot] = useState(() => stageRef.current.snapshot())
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState(storage.get('speed', 'normal'))
  const [stepMode, setStepMode] = useState(false)
  const [zoom, setZoom] = useState('auto')
  const [ask, setAsk] = useState(null)
  const [askValue, setAskValue] = useState('')
  const [message, setMessage] = useState(null)
  const [preview, setPreview] = useState({ segments: [], triggers: [{ kind: 'drapeau' }], holes: [] })
  const [showGhost, setShowGhost] = useState(false)
  const [keysPressed, setKeysPressed] = useState([])
  const keyChain = useRef(Promise.resolve())
  const keysMode = atelier.verif?.type === 'touches'

  const stepModeRef = useRef(stepMode)
  stepModeRef.current = stepMode
  const speedRef = useRef(speed)
  speedRef.current = speed

  const load = useCallback((state) => {
    setInitialState(state)
    setLoadKey((k) => k + 1)
  }, [])

  const resetStage = useCallback(() => {
    stageRef.current = new StageModel(opts.initial)
    setSnapshot(stageRef.current.snapshot())
    setKeysPressed([])
  }, [opts])

  // changement de tâche : on recharge le travail sauvegardé ou le programme de départ.
  // L'effet se synchronise avec des systèmes externes (localStorage, éditeur Blockly,
  // exécution en cours) : la remise à zéro de l'état local en fait partie.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    runToken.current = null
    setRunning(false)
    setAsk(null)
    setMessage(null)
    setShowGhost(false)
    setZoom('auto')
    resetStage()
    const saved = storage.get(storageKey, null)
    load(saved ?? stateFromCode(exercise, task.code))
  }, [task.key]) // eslint-disable-line react-hooks/exhaustive-deps
  /* eslint-enable react-hooks/set-state-in-effect */

  const ghost = useMemo(() => {
    if (!showGhost || !atelier.solution) return null
    return runToEnd(program(atelier.solution), opts).stage.segments
  }, [showGhost, atelier.solution, opts])

  const onEditorChange = useCallback(() => {
    const editor = editorRef.current
    if (!editor) return
    const prog = editor.getProgram()
    // on ne conserve que les programmes réellement modifiés
    if (formatProgram(prog) === departText) storage.remove(storageKey)
    else storage.set(storageKey, editor.getState())
    const triggers = triggersOf(prog)
    // cadrage : sur le tracé du drapeau ; sans drapeau (touches), la scène entière
    const hasFlag = triggers.some((t) => t.kind === 'drapeau')
    const segments = hasFlag ? runToEnd(prog, opts).stage.segments : []
    setPreview({ segments, triggers: triggers.length ? triggers : [{ kind: 'drapeau' }], holes: collectHoles(prog) })
  }, [opts, storageKey, departText])

  const render = () => setSnapshot(stageRef.current.snapshot())

  const stop = useCallback(() => {
    runToken.current = null
    stepResolver.current?.()
    askRef.current?.resolve(undefined)
    askRef.current = null
    setAsk(null)
    editorRef.current?.highlight(null)
    setRunning(false)
  }, [])

  const start = useCallback(async (trigger = { kind: 'drapeau' }) => {
    const editor = editorRef.current
    if (!editor) return
    stop()
    editor.clearErrors()
    setMessage(null)
    const prog = editor.getProgram()
    // le drapeau repart d'une scène neuve ; une touche continue le tracé (comme dans Scratch)
    const stage = trigger.kind === 'touche' ? stageRef.current : new StageModel(opts.initial)
    stageRef.current = stage
    if (trigger.kind === 'touche') setKeysPressed((k) => [...k, trigger.key])
    else setKeysPressed([])
    const gen = execute(prog, stage, trigger)
    const token = {}
    runToken.current = token
    setRunning(true)
    render()
    let input
    let steps = 0
    try {
      for (;;) {
        if (runToken.current !== token) return
        const { value, done } = gen.next(input)
        input = undefined
        if (done) break
        steps++
        const delay = SPEEDS.find((s) => s.id === speedRef.current)?.delay ?? 90
        const animate = delay > 0 || stepModeRef.current
        if (value.ask !== undefined) {
          editor.highlight(value.node.id)
          render()
          const suggestion = opts.answers[0]
          setAskValue(suggestion !== undefined ? String(suggestion).replace('.', ',') : '')
          input = await new Promise((resolve) => {
            askRef.current = { question: value.ask, resolve }
            setAsk(askRef.current)
          })
          askRef.current = null
          setAsk(null)
          if (input === undefined) return
          continue
        }
        if (animate) {
          editor.highlight(value.node.id)
          render()
        }
        if (stepModeRef.current) {
          await new Promise((resolve) => { stepResolver.current = resolve })
        } else if (delay > 0 && value.node.kind !== 'repeter' && value.node.kind !== 'appel') {
          await sleep(delay)
        } else if (steps % 400 === 0) {
          render()
          await sleep(0)
        }
        if (value.pause && delay >= 90) {
          render()
          await sleep(Math.min(value.pause, 3) * 1000)
        }
      }
    } catch (e) {
      if (!(e instanceof ScratchError)) throw e
      setMessage({ ok: false, text: e.message })
      editor.showError(e.node?.id, e.message)
    } finally {
      if (runToken.current === token) {
        runToken.current = null
        render()
        editor.highlight(null)
        setRunning(false)
      }
    }
  }, [opts, stop])

  /** Appui sur une touche : les appuis rapides sont mis en file pour ne rien perdre. */
  const pressKey = useCallback((key) => {
    keyChain.current = keyChain.current.then(() => start({ kind: 'touche', key }))
    return keyChain.current
  }, [start])

  const onStageKey = (e) => {
    const key = scratchKey(e)
    if (!key || !preview.triggers.some((t) => t.kind === 'touche' && t.key === key)) return
    e.preventDefault()
    pressKey(key)
  }

  const onVerify = () => {
    const editor = editorRef.current
    editor.clearErrors()
    const result = keysMode
      ? verifyKeys(stageRef.current.segments, exercise, atelier)
      : verify(editor.getProgram(), exercise, atelier)
    setMessage({ ok: result.ok, text: result.message })
    if (result.error?.node) editor.showError(result.error.node.id, result.error.message)
    if (result.ok) onVerified?.(task.key)
  }

  const onReset = () => {
    if (!window.confirm('Revenir au programme de départ ? Tes modifications seront perdues.')) return
    storage.remove(storageKey)
    stop()
    resetStage()
    setMessage(null)
    load(stateFromCode(exercise, task.code))
  }

  const onReplayKeys = async () => {
    stop()
    resetStage()
    setMessage({ ok: true, text: `Solution : ${atelier.verif.solution}` })
    for (const key of parseKeys(atelier.verif.solution)) await pressKey(key)
  }

  const onSolution = () => {
    if (!window.confirm('Afficher la solution dans l\'éditeur ? (Ton travail actuel sera remplacé.)')) return
    stop()
    resetStage()
    setMessage({ ok: true, text: 'Solution chargée : lance-la avec le drapeau vert pour l\'observer.' })
    load(stateFromCode(exercise, atelier.solution))
  }

  const onLoadProgramme = (e) => {
    const p = exercise.programmes.find((x) => x.id === e.target.value)
    e.target.value = ''
    if (!p) return
    if (!window.confirm(`Charger « ${p.titre} » dans l'éditeur ? (Ton travail actuel sera remplacé.)`)) return
    stop()
    resetStage()
    setMessage(null)
    load(stateFromCode(exercise, loadableCode(exercise, p)))
  }

  const holes = preview.holes.filter((h) => h !== '?')

  return (
    <section className="workshop" aria-label="Atelier Scratch">
      <header className="workshop-head">
        <div>
          <div className="workshop-kicker">Atelier{verified && <span className="badge-ok">✓ réussi</span>}</div>
          <h2 className="workshop-title">{task.titre}</h2>
          {task.consigne && <RichText className="workshop-consigne" text={task.consigne} />}
        </div>
        <div className="workshop-tools">
          <select className="select" onChange={onLoadProgramme} defaultValue="" aria-label="Charger un programme de l'énoncé">
            <option value="" disabled>Charger un programme de l'énoncé…</option>
            {exercise.programmes.map((p) => <option key={p.id} value={p.id}>{p.titre}</option>)}
          </select>
          <button type="button" className="btn btn-ghost" onClick={onReset}>↺ Recommencer</button>
        </div>
      </header>

      <div className="workshop-body">
        <div className="editor-pane">
          <BlocklyEditor ref={editorRef} initialState={initialState} loadKey={loadKey} onChange={onEditorChange} />
          {holes.length > 0 && (
            <div className="holes-hint">
              Cases à compléter : {holes.map((h, i) => <span key={i} className="hole-chip">{h || 'vide'}</span>)}
            </div>
          )}
        </div>

        <div className="stage-pane">
          <div className="run-bar">
            {preview.triggers.map((t) => (
              <button
                key={t.kind + (t.key ?? '')}
                type="button"
                className={`btn ${t.kind === 'drapeau' ? 'btn-flag' : 'btn-key'}`}
                onClick={() => (t.kind === 'touche' ? pressKey(t.key) : start(t))}
                title={t.kind === 'drapeau' ? 'Lancer le programme (drapeau vert)' : `Simuler l'appui sur la touche ${t.key}`}
              >
                {t.kind === 'drapeau' ? '🏁 Lancer' : `⌨ ${t.key}`}
              </button>
            ))}
            <button type="button" className="btn btn-stop" onClick={stop} disabled={!running} title="Arrêter">⏹</button>
            {stepMode && running && (
              <button type="button" className="btn" onClick={() => stepResolver.current?.()}>Pas suivant ▸</button>
            )}
            <label className="toggle">
              <input type="checkbox" checked={stepMode} onChange={(e) => { setStepMode(e.target.checked); if (!e.target.checked) stepResolver.current?.() }} />
              Pas à pas
            </label>
          </div>

          <div className="stage-focus" tabIndex={0} onKeyDown={onStageKey} aria-label="Scène : clique ici puis utilise le clavier">
          <Stage snapshot={snapshot} decor={exercise.decor ?? []} ghost={ghost} fitSegments={preview.segments} zoom={zoom}>
            {ask && (
              <form
                className="ask"
                onSubmit={(e) => { e.preventDefault(); ask.resolve(askValue) }}
              >
                <label>
                  <span className="ask-question">{ask.question}</span>
                  <input autoFocus value={askValue} onChange={(e) => setAskValue(e.target.value)} />
                </label>
                <button type="submit" className="btn btn-small">✔</button>
              </form>
            )}
          </Stage>
          </div>
          {preview.triggers.some((t) => t.kind === 'touche') && (
            <div className="keys-bar">
              <span>Touches pressées : {keysPressed.length ? <b>{keysPressed.join(' ')}</b> : <i>aucune (clique sur la scène puis utilise le clavier)</i>}</span>
              <button type="button" className="btn btn-small btn-ghost" onClick={() => { stop(); resetStage() }}>Effacer la scène</button>
            </div>
          )}

          <div className="stage-info">
            <span>x : <b>{Math.round(snapshot.x * 100) / 100}</b></span>
            <span>y : <b>{Math.round(snapshot.y * 100) / 100}</b></span>
            <span>direction : <b>{Math.round(snapshot.direction * 100) / 100}</b></span>
            <span>stylo : <b>{snapshot.penDown ? 'en écriture' : 'relevé'}</b></span>
          </div>

          <div className="stage-options">
            <label>
              Vitesse
              <select className="select" value={speed} onChange={(e) => { setSpeed(e.target.value); storage.set('speed', e.target.value) }}>
                {SPEEDS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
            <label>
              Vue
              <select className="select" value={String(zoom)} onChange={(e) => setZoom(e.target.value === 'auto' ? 'auto' : Number(e.target.value))}>
                {ZOOMS.map((z) => <option key={z.id} value={String(z.id)}>{z.label}</option>)}
              </select>
            </label>
            {atelier.figureEnonce && (
              <label className="toggle">
                <input type="checkbox" checked={showGhost} onChange={(e) => setShowGhost(e.target.checked)} />
                Figure de l'énoncé en filigrane
              </label>
            )}
          </div>
        </div>
      </div>

      <footer className="workshop-foot">
        {keysMode && (
          <>
            <button type="button" className="btn btn-primary" onClick={onVerify}>✔ Vérifier mon tracé</button>
            <button type="button" className="btn btn-ghost" onClick={onReplayKeys}>Voir la solution</button>
          </>
        )}
        {atelier.solution && (
          <>
            <button type="button" className="btn btn-primary" onClick={onVerify}>✔ Vérifier ma construction</button>
            <button type="button" className="btn btn-ghost" onClick={onSolution}>Voir la solution</button>
          </>
        )}
        {message && (
          <div className={`feedback ${message.ok ? 'feedback-ok' : 'feedback-ko'}`} role="status">{message.text}</div>
        )}
      </footer>
    </section>
  )
}
