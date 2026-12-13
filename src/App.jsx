import { useCallback, useEffect, useState } from 'react'
import ExercisePage from './components/ExercisePage.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Sidebar from './components/Sidebar.jsx'
import { exercises, findExercise } from './exercises/index.js'
import { storage } from './storage.js'

function currentRoute() {
  const m = /^#\/exercice\/([\w-]+)/.exec(window.location.hash)
  return m ? findExercise(m[1]) : null
}

export default function App() {
  const [exercise, setExercise] = useState(currentRoute)
  const [progress, setProgress] = useState(() => storage.get('progress', {}))
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onHash = () => {
      setExercise(currentRoute())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = exercise
      ? `${exercise.session} ${exercise.sujet} – ${exercise.titre} · Scratch CRPE`
      : 'Scratch au CRPE – annales interactives'
  }, [exercise])

  const onVerified = useCallback((key) => {
    setProgress((p) => {
      const next = { ...p, [key]: true }
      storage.set('progress', next)
      return next
    })
  }, [])

  return (
    <div className={`app ${exercise ? 'app-exercise' : ''}`}>
      <header className="topbar">
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Afficher la liste des annales"
          aria-expanded={menuOpen}
        >
          ☰
        </button>
        <a href="#/" className="brand">
          <span className="brand-logo" aria-hidden>🐱</span>
          <span>Scratch <b>CRPE</b></span>
        </a>
        <span className="topbar-sub">Exercices de programmation des annales 2022 – 2026</span>
      </header>
      <div className={`layout ${exercise ? 'layout-exercise' : ''}`}>
        <Sidebar currentId={exercise?.id} progress={progress} open={menuOpen} onNavigate={() => setMenuOpen(false)} />
        {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} aria-hidden />}
        <main className="main">
          {exercise ? (
            <ExercisePage
              key={exercise.id}
              exercise={exercise}
              progress={progress}
              onVerified={onVerified}
              previous={exercises[exercises.indexOf(exercise) - 1]}
              next={exercises[exercises.indexOf(exercise) + 1]}
            />
          ) : (
            <Home progress={progress} />
          )}
          <Footer />
        </main>
      </div>
    </div>
  )
}
