import { exercises, sessions, SOURCE_URL, sujets } from '../exercises/index.js'
import FigureThumb from './FigureThumb.jsx'
import { exerciseProgress } from './Sidebar.jsx'

/** Tracé représentatif d'un exercice pour sa vignette. */
export function thumbnailOf(ex) {
  const q = ex.questions.find((x) => x.atelier?.figureEnonce && x.atelier.solution)
  if (q) return { code: q.atelier.solution, answers: q.atelier.entrees ?? ex.entrees, initial: q.atelier.initial ?? ex.initial }
  if (ex.figures?.length) return { code: ex.figures[0].code, answers: ex.figures[0].entrees ?? ex.entrees }
  const q2 = ex.questions.find((x) => x.atelier?.solution || x.atelier?.depart)
  if (q2 && ex.theme === 'trace') return { code: q2.atelier.solution ?? q2.atelier.depart, answers: ex.entrees, initial: q2.atelier.initial }
  return null
}

export default function Home({ progress }) {
  const total = exercises.reduce((n, ex) => n + exerciseProgress(ex, progress).total, 0)
  const done = exercises.reduce((n, ex) => n + exerciseProgress(ex, progress).done, 0)

  return (
    <div className="home">
      <section className="hero">
        <h1>Scratch au CRPE : les annales en action</h1>
        <p>
          Tous les exercices de programmation Scratch des sujets de mathématiques du CRPE (2022 → 2026),
          transcrits fidèlement : lis l'énoncé, exécute les programmes proposés, puis <strong>construis ta propre
          réponse</strong> dans un éditeur de blocs et fais-la vérifier automatiquement.
        </p>
        <div className="hero-stats">
          <div><b>{exercises.length}</b> exercices Scratch</div>
          <div><b>{sujets.length}</b> sujets dépouillés</div>
          <div><b>{done}/{total}</b> constructions réussies</div>
        </div>
      </section>

      <section className="howto">
        <div><span>1</span><p><b>Lis l'énoncé</b> et les programmes, affichés comme dans Scratch.</p></div>
        <div><span>2</span><p><b>Ouvre l'atelier</b> d'une question : complète les cases (A, B, M…), déplace ou modifie les blocs.</p></div>
        <div><span>3</span><p><b>Lance</b> avec le drapeau (pas à pas si besoin), puis <b>vérifie</b> : ta figure ou tes résultats sont comparés à la solution.</p></div>
      </section>

      {[...sessions].reverse().map((session) => (
        <section key={session} className="home-session">
          <h2>Session {session}</h2>
          <div className="cards">
            {sujets.filter((s) => s.session === session).flatMap((s) =>
              s.exercices.map((ex) => {
                const thumb = thumbnailOf(ex)
                const { done: d, total: t } = exerciseProgress(ex, progress)
                return (
                  <a key={ex.id} className="card" href={`#/exercice/${ex.id}`}>
                    <div className="card-thumb">
                      {thumb ? <FigureThumb {...thumb} size={120} /> : <span className="card-icon" aria-hidden>🧮</span>}
                    </div>
                    <div className="card-body">
                      <div className="card-kicker">{s.sujet} · {ex.exercice}</div>
                      <div className="card-title">{ex.titre}</div>
                      <div className="card-tags">
                        {ex.notions.slice(0, 3).map((n) => <span key={n} className="tag">{n}</span>)}
                      </div>
                      {t > 0 && <div className={`card-progress ${d === t ? 'complete' : ''}`}>{d === t ? '✓ ' : ''}{d}/{t} construction{t > 1 ? 's' : ''}</div>}
                    </div>
                  </a>
                )
              }),
            )}
          </div>
          {sujets.some((s) => s.session === session && !s.exercices.length) && (
            <p className="home-empty">
              Sans exercice Scratch :{' '}
              {sujets.filter((s) => s.session === session && !s.exercices.length).map((s) => `${s.sujet} (${s.remarque})`).join(' · ')}
            </p>
          )}
        </section>
      ))}

      <p className="home-note">
        Sujets officiels : <a href={SOURCE_URL} target="_blank" rel="noreferrer">devenirenseignant.gouv.fr</a>.
        Le sujet EST MAT 2 de la session 2022 n'est pas encore dépouillé : les contributions sont bienvenues.
      </p>
    </div>
  )
}
