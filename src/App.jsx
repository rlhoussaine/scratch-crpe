import { useState, useRef, useCallback } from 'react'
import TurtleEngine from './engine/TurtleEngine'
import { runBlocksAnimated } from './utils/blockRunner'
import ExerciseList from './components/ExerciseList'
import ExercisePanel from './components/ExercisePanel'
import BlockSequence from './components/BlockSequence'
import TurtleCanvas from './components/TurtleCanvas'
import Toolbar from './components/Toolbar'
import VariablePanel from './components/VariablePanel'
import AskModal from './components/AskModal'
import './App.css'

export default function App() {
  const engineRef = useRef(new TurtleEngine())
  const cancelRef = useRef(false)

  const [selectedExercise, setSelectedExercise] = useState(null)
  const [activeSubIndex, setActiveSubIndex] = useState(0)
  const [segments, setSegments] = useState([])
  const [turtleState, setTurtleState] = useState(engineRef.current.getState())
  const [activePath, setActivePath] = useState(null)
  const [isRunning, setIsRunning] = useState(false)
  const [animDelay, setAnimDelay] = useState(300)
  const [variables, setVariables] = useState({})
  const [askModal, setAskModal] = useState(null)

  const activeBlocks = selectedExercise?.subExercises
    ? selectedExercise.subExercises[activeSubIndex]?.blocks ?? []
    : selectedExercise?.blocks ?? []

  const activeSub = selectedExercise?.subExercises?.[activeSubIndex]
  const isQuiz = activeSub?.type === 'quiz' || (!activeSub && selectedExercise?.type === 'quiz')
  const isCalcul = selectedExercise?.type === 'calcul' && !isQuiz
  const hasBlocks = activeBlocks && activeBlocks.length > 0
  const showCanvas = selectedExercise && !isQuiz
  const showBlocksReadOnly = selectedExercise && isQuiz && hasBlocks

  const askCallback = useCallback((label, defaultVal) => {
    return new Promise((resolve) => {
      setAskModal({ label, defaultVal, resolve })
    })
  }, [])

  const handleAskOk = useCallback((value) => {
    if (askModal?.resolve) {
      askModal.resolve(value)
    }
    setAskModal(null)
  }, [askModal])

  const handleRun = useCallback(async () => {
    if (!selectedExercise || isQuiz || isRunning) return
    setIsRunning(true)
    setActivePath(null)
    cancelRef.current = false
    const engine = engineRef.current
    engine.reset()
    setSegments([])
    setTurtleState(engine.getState())
    const vars = {}
    setVariables(vars)

    await runBlocksAnimated(
      activeBlocks,
      engine,
      vars,
      (path) => { setActivePath(path) },
      () => {
        setSegments([...engine.getSegments()])
        setTurtleState({ ...engine.getState() })
        setVariables({ ...vars })
      },
      animDelay,
      cancelRef,
      {},
      [],
      askCallback
    )

    setSegments(engine.getSegments())
    setTurtleState(engine.getState())
    setVariables({ ...vars })
    setActivePath(null)
    setIsRunning(false)
  }, [selectedExercise, activeBlocks, isQuiz, isRunning, animDelay, askCallback])

  const handleStop = useCallback(() => {
    cancelRef.current = true
    setIsRunning(false)
    setActivePath(null)
  }, [])

  const handleResetCanvas = useCallback(() => {
    const engine = engineRef.current
    engine.reset()
    setSegments([])
    setTurtleState(engine.getState())
    setVariables({})
  }, [])

  const handleSelect = useCallback((exercise) => {
    setSelectedExercise(exercise)
    setActiveSubIndex(0)
    const engine = engineRef.current
    engine.reset()
    setSegments([])
    setTurtleState(engine.getState())
    setVariables({})
  }, [])

  const handleSubSelect = useCallback((i) => {
    setActiveSubIndex(i)
    const engine = engineRef.current
    engine.reset()
    setSegments([])
    setTurtleState(engine.getState())
    setVariables({})
  }, [])

  return (
    <div className="app">
      {askModal && (
        <AskModal
          label={askModal.label}
          defaultVal={askModal.defaultVal}
          onConfirm={handleAskOk}
        />
      )}
      <header className="scratch-header">
        <div className="scratch-logo">scratch-CRPE</div>
        <div className="scratch-subtitle">Annales CRPE 2022-2025</div>
      </header>

      <div className="app-body">
        <ExerciseList
          selectedId={selectedExercise?.id}
          onSelect={handleSelect}
        />
        <main className="main-area">
          <ExercisePanel
            exercise={selectedExercise}
            activeSubIndex={activeSubIndex}
            onSubSelect={handleSubSelect}
          />
          {showBlocksReadOnly && (
            <div className="workspace workspace-readonly">
              <div className="scripts-area">
                <div className="readonly-label">Programme Scratch à analyser</div>
                <BlockSequence blocks={activeBlocks} />
              </div>
            </div>
          )}
          {showCanvas && activeBlocks.length > 0 && (
            <div className="workspace">
              <div className="scripts-area">
                <BlockSequence
                  blocks={activeBlocks}
                  activePath={activePath}
                />
                <Toolbar
                  onRun={handleRun}
                  onStop={handleStop}
                  onResetCanvas={handleResetCanvas}
                  isRunning={isRunning}
                  animDelay={animDelay}
                  onSpeedChange={setAnimDelay}
                />
              </div>
              <div className="canvas-area">
                {isCalcul ? (
                  <VariablePanel variables={variables} />
                ) : (
                  <TurtleCanvas segments={segments} turtleState={turtleState} variables={variables} />
                )}
              </div>
            </div>
          )}
          {showCanvas && activeBlocks.length === 0 && selectedExercise?.subExercises && (
            <div className="exercise-panel exercise-panel-empty">
              <p>Sélectionnez une question ci-dessus pour voir les blocs</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
