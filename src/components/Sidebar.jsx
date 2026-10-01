import { useMemo, useState } from 'react'
import { questionKey, sessions, sujets } from '../exercises/index.js'

const FILTERS = [
  { id: 'tous', label: 'Tous' },
  { id: 'trace', label: 'Tracés' },
  { id: 'calcul', label: 'Calculs' },
]

const normalize = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function exerciseProgress(exercise, progress) {
  const checkable = exercise.questions.filter((q) => q.atelier?.solution)
  const done = checkable.filter((q) => progress[questionKey(exercise, q)]).length
  return { done, total: checkable.length }
}

export default function Sidebar({ currentId, progress, onNavigate, open }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('tous')

  const matches = useMemo(() => {
    const q = normalize(query.trim())
    return (ex) =>
      (filter === 'tous' || ex.theme === filter) &&
      (!q || normalize([ex.titre, ex.sujet, ex.exercice, String(ex.session), ...ex.notions].join(' ')).includes(q))
  }, [query, filter])

  return (
    <nav className={`sidebar ${open ? 'sidebar-open' : ''}`} aria-label="Annales">
      <div className="sidebar-search">
        <input
          type="search"
          placeholder="Rechercher (notion, année…)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Rechercher un exercice"
        />
        <div className="chips" role="group" aria-label="Filtrer par type">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${filter === f.id ? 'chip-active' : ''}`}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-list">
        <a href="#/" className={`nav-home ${currentId ? '' : 'active'}`} onClick={() => onNavigate?.()}>
          ⌂ Toutes les annales
        </a>
        {[...sessions].reverse().map((session) => {
          const groups = sujets.filter((s) => s.session === session)
          const visible = groups.flatMap((s) => s.exercices.filter(matches))
          if (!visible.length && (query || filter !== 'tous')) return null
          return (
            <section key={session} className="nav-session">
              <h3>Session {session}</h3>
              {groups.map((s) => {
                const list = s.exercices.filter(matches)
                if (!list.length) {
                  if (query || filter !== 'tous') return null
                  return (
                    <div key={s.sujet} className="nav-sujet nav-sujet-empty" title={s.remarque}>
                      <span>{s.sujet}</span>
                      <small>{s.remarque ?? 'absent'}</small>
                    </div>
                  )
                }
                return list.map((ex) => {
                  const { done, total } = exerciseProgress(ex, progress)
                  return (
                    <a
                      key={ex.id}
                      href={`#/exercice/${ex.id}`}
                      className={`nav-item ${currentId === ex.id ? 'active' : ''}`}
                      onClick={() => onNavigate?.()}
                    >
                      <span className="nav-item-top">
                        <span className="nav-sujet-label">{s.sujet} · {ex.exercice.replace('Exercice', 'Ex.')}</span>
                        <span className={`nav-theme nav-theme-${ex.theme}`}>{ex.theme === 'calcul' ? 'calcul' : 'tracé'}</span>
                      </span>
                      <span className="nav-title">{ex.titre}</span>
                      {total > 0 && (
                        <span className={`nav-progress ${done === total ? 'complete' : ''}`}>
                          <span className="bar"><span style={{ width: `${(100 * done) / total}%` }} /></span>
                          {done}/{total}
                        </span>
                      )}
                    </a>
                  )
                })
              })}
            </section>
          )
        })}
      </div>
    </nav>
  )
}
