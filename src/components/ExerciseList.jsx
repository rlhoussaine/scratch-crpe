import { exercisesByYear } from '../exercises'
import './ExerciseList.css'

const YEARS = [2025, 2024, 2023, 2022]

function getAnnaleLabel(ex) {
  if (ex.groupement) return `EST MAT ${ex.groupement}`
  if (ex.session) return 'Supplément'
  return ex.id
}

export default function ExerciseList({ selectedId, onSelect }) {
  return (
    <nav className="exercise-list">
      <h1 className="exercise-list-title">CRPE Scratch</h1>

      {YEARS.map((year) => {
        const exercises = exercisesByYear[year] || []
        if (exercises.length === 0) return null
        return (
          <div key={year} className="exercise-year-group">
            <h3 className="year-heading">{year}</h3>
            <ul>
              {exercises.map((ex) => (
                <li key={ex.id}>
                  <button
                    className={`exercise-item ${selectedId === ex.id ? 'active' : ''}`}
                    onClick={() => onSelect(ex)}
                  >
                    <span className="ex-title">{getAnnaleLabel(ex)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}
