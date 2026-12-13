import { useEffect, useMemo, useState } from 'react'
import { exerciseBlocks, program } from '../engine/verify.js'
import { LICENCE_URL, questionKey, SOURCE_URL } from '../exercises/index.js'
import FigureThumb from './FigureThumb.jsx'
import RichText from './RichText.jsx'
import ScriptView from './ScriptView.jsx'
import Workshop, { loadableCode } from './Workshop.jsx'

function questionTask(exercise, q) {
  return {
    key: questionKey(exercise, q),
    titre: q.bonus ? 'Prolongement' : `Question ${q.num}`,
    consigne: q.atelier.consigne,
    code: q.atelier.depart,
    atelier: q.atelier,
  }
}

function programmeTask(exercise, p) {
  return {
    key: `${exercise.id}#programme-${p.id}`,
    titre: p.titre,
    consigne: 'Programme de l\'énoncé : exécute-le, observe-le, modifie-le librement.',
    code: loadableCode(exercise, p),
    atelier: { initial: p.initial },
  }
}

function Question({ exercise, q, active, done, onOpen }) {
  const [showCorrection, setShowCorrection] = useState(false)
  const at = q.atelier
  return (
    <article className={`question ${active ? 'question-active' : ''} ${q.bonus ? 'question-bonus' : ''}`}>
      <header>
        <span className="q-num">{q.bonus ? '★' : q.num}</span>
        {q.bonus && <span className="q-bonus">Prolongement (hors sujet officiel)</span>}
        {done && <span className="badge-ok">✓ réussi</span>}
      </header>
      <RichText text={q.texte} />
      {at?.figureEnonce && (
        <FigureThumb
          code={at.solution}
          answers={at.entrees ?? exercise.entrees}
          initial={at.initial ?? exercise.initial}
          decor={exercise.decor}
          size={170}
          label="Figure de l'énoncé"
        />
      )}
      <div className="q-actions">
        {at && (
          <button type="button" className={`btn ${active ? 'btn-primary' : 'btn-outline'}`} onClick={onOpen}>
            {at.solution ? '🛠 Construire dans l\'atelier' : '▶ Tester dans l\'atelier'}
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={() => setShowCorrection((v) => !v)} aria-expanded={showCorrection}>
          {showCorrection ? 'Masquer la correction' : 'Voir la correction'}
        </button>
      </div>
      {showCorrection && <RichText className="correction" text={q.correction} />}
    </article>
  )
}

export default function ExercisePage({ exercise, progress, onVerified, previous, next }) {
  const tasks = useMemo(
    () => exercise.questions.filter((q) => q.atelier).map((q) => questionTask(exercise, q)),
    [exercise],
  )
  const [task, setTask] = useState(tasks[0] ?? programmeTask(exercise, exercise.programmes[0]))
  const [showImage, setShowImage] = useState(false)
  const [imageOk, setImageOk] = useState(true)

  useEffect(() => {
    setTask(tasks[0] ?? programmeTask(exercise, exercise.programmes[0]))
    setShowImage(false)
    setImageOk(true)
  }, [exercise, tasks])

  const blocks = exerciseBlocks(exercise)
  const openTask = (t) => {
    setTask(t)
    if (window.matchMedia('(max-width: 1100px)').matches) {
      document.querySelector('.workshop')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="exercise">
      <article className="enonce-pane">
        <div className="breadcrumb">
          <span>
            <a href="#/">Annales</a> › Session {exercise.session} › {exercise.sujet} › {exercise.exercice}
          </span>
          <span className="pager">
            {previous && <a href={`#/exercice/${previous.id}`} title={`${previous.session} ${previous.sujet} – ${previous.titre}`}>‹ Précédent</a>}
            {next && <a href={`#/exercice/${next.id}`} title={`${next.session} ${next.sujet} – ${next.titre}`}>Suivant ›</a>}
          </span>
        </div>
        <h1>{exercise.titre}</h1>
        <div className="meta">
          <span className={`nav-theme nav-theme-${exercise.theme}`}>{exercise.theme === 'calcul' ? 'Programme de calcul' : 'Tracé géométrique'}</span>
          {exercise.echelle && <span className="meta-item">Échelle : {exercise.echelle}</span>}
          <a className="meta-item" href={SOURCE_URL} target="_blank" rel="noreferrer">Sujets officiels ↗</a>
        </div>
        <div className="card-tags">{exercise.notions.map((n) => <span key={n} className="tag">{n}</span>)}</div>

        {exercise.image && imageOk && (
          <div className="original">
            <button type="button" className="btn btn-ghost btn-small" onClick={() => setShowImage((v) => !v)} aria-expanded={showImage}>
              {showImage ? '▾' : '▸'} Extrait du sujet original
            </button>
            {showImage && (
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}${exercise.image}`}
                  alt={`Extrait du sujet ${exercise.session} ${exercise.sujet}, ${exercise.exercice}`}
                  onError={() => setImageOk(false)}
                />
                <figcaption className="source-note">
                  Source : CRPE session {exercise.session}, {exercise.sujet}, © Ministère de l'Éducation nationale
                  (<a href={SOURCE_URL} target="_blank" rel="noreferrer">devenirenseignant.gouv.fr</a>) —{' '}
                  <a href={LICENCE_URL} target="_blank" rel="noreferrer">Licence Ouverte / Etalab 2.0</a>.
                </figcaption>
              </figure>
            )}
          </div>
        )}

        <RichText className="enonce" text={exercise.enonce} />

        <div className="programmes">
          {exercise.programmes.map((p) => (
            <figure key={p.id} className="programme">
              <figcaption>
                <span>{p.titre}</span>
                <button type="button" className="btn btn-small btn-outline" onClick={() => openTask(programmeTask(exercise, p))}>
                  Ouvrir dans l'atelier
                </button>
              </figcaption>
              <ScriptView program={program(p.code, blocks)} lignes={p.lignes} etiquettes={p.etiquettes} />
            </figure>
          ))}
        </div>

        {exercise.figures?.length > 0 && (
          <div className="figures">
            <div className="figures-grid">
              {exercise.figures.map((f) => (
                <FigureThumb key={f.titre} code={f.code} answers={f.entrees ?? exercise.entrees} label={f.titre} size={130} />
              ))}
            </div>
            {exercise.figuresNote && <p className="note">{exercise.figuresNote}</p>}
          </div>
        )}

        <h2 className="questions-title">Questions</h2>
        {exercise.questions.map((q) => {
          const key = questionKey(exercise, q)
          return (
            <Question
              key={key}
              exercise={exercise}
              q={q}
              active={task.key === key}
              done={!!progress[key]}
              onOpen={() => openTask(questionTask(exercise, q))}
            />
          )
        })}
      </article>

      <Workshop
        exercise={exercise}
        task={task}
        verified={!!progress[task.key]}
        onVerified={onVerified}
      />
    </div>
  )
}
