import { useState, useEffect } from 'react'
import './ExercisePanel.css'

export default function ExercisePanel({ exercise, activeSubIndex, onSubSelect }) {
  const [showHints, setShowHints] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)

  useEffect(() => {
    setShowHints(false)
    setShowAnswer(false)
  }, [exercise?.id, activeSubIndex])

  if (!exercise) {
    return (
      <div className="exercise-panel exercise-panel-empty">
        <div className="empty-panel-content">
          <div className="empty-panel-icon">📐</div>
          <p>Sélectionnez un exercice dans la liste de gauche</p>
        </div>
      </div>
    )
  }

  const activeSub = exercise.subExercises?.[activeSubIndex]
  const isQuiz = activeSub?.type === 'quiz' || (!activeSub && exercise.type === 'quiz')

  const description = activeSub?.description || exercise.description
  const question = activeSub?.question || exercise.question
  const answer = activeSub?.answer || exercise.answer
  const hints = exercise.hints || []

  return (
    <div className="exercise-panel">
      <div className="exercise-header">
        <div className="exercise-badges">
          <span className="exercise-year">{exercise.year}</span>
        </div>
        <h2>{exercise.title}</h2>
      </div>

      {description && (
        <p className="exercise-description" style={{ whiteSpace: 'pre-line' }}>
          {description}
        </p>
      )}

      {exercise.subExercises && (
        <div className="sub-exercise-tabs">
          {exercise.subExercises.map((sub, i) => (
            <button
              key={i}
              className={`sub-tab ${activeSubIndex === i ? 'active' : ''}`}
              onClick={() => onSubSelect(i)}
            >
              {sub.subtitle || sub.title || `Script ${i + 1}`}
            </button>
          ))}
        </div>
      )}

      {question && (
        <div className="exercise-question" style={{ whiteSpace: 'pre-line' }}>
          <span className="question-label">Question</span>
          {question}
        </div>
      )}

      {hints.length > 0 && (
        <div className="exercise-hints">
          {isQuiz ? (
            hints.map((hint, i) => (
              <details key={i} className="hint-detail">
                <summary>Indice {i + 1}</summary>
                <p>{hint}</p>
              </details>
            ))
          ) : (
            <>
              <button
                className="toggle-btn"
                onClick={() => setShowHints(!showHints)}
              >
                {showHints ? '▾ Masquer les indices' : '▸ Afficher les indices'}
              </button>
              {showHints && (
                <ul className="hints-list">
                  {hints.map((hint, i) => (
                    <li key={i}>{hint}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      )}

      {answer && (
        <div className="exercise-answer">
          <button
            className="toggle-btn answer-toggle"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            {showAnswer ? '▾ Masquer le corrigé' : '▸ Voir le corrigé'}
          </button>
          {showAnswer && (
            <div className="answer-content">
              <p className="answer-text" style={{ whiteSpace: 'pre-line' }}>{answer}</p>
              {exercise.corrige && (
                <CorrigeDetails corrige={exercise.corrige} />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function CorrigeDetails({ corrige }) {
  return (
    <div className="corrige-details">
      {corrige.figure && (
        <div className="corrige-section">
          <strong>Figure attendue :</strong> {corrige.figure}
        </div>
      )}
      {corrige.variables && Object.keys(corrige.variables).length > 0 && (
        <div className="corrige-section">
          <strong>Valeurs :</strong>
          <div className="corrige-vars">
            {Object.entries(corrige.variables).map(([k, v]) => (
              <span key={k} className="corrige-var">
                <code>{k}</code> = <strong>{v}</strong>
              </span>
            ))}
          </div>
        </div>
      )}
      {corrige.etapes && corrige.etapes.length > 0 && (
        <div className="corrige-section">
          <strong>Étapes clés :</strong>
          <ol className="corrige-etapes">
            {corrige.etapes.map((e, i) => <li key={i}>{e}</li>)}
          </ol>
        </div>
      )}
      {corrige.erreurs_classiques && corrige.erreurs_classiques.length > 0 && (
        <div className="corrige-section corrige-errors">
          <strong>Erreurs classiques :</strong>
          <ul>
            {corrige.erreurs_classiques.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
