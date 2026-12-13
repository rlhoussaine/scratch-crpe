import { ISSUES_URL, LICENCE_URL, REPO_URL, SOURCE_URL } from '../exercises/index.js'

/** Pied de page : sources, avertissements et licences. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        <b>Corrections non officielles</b> : elles sont rédigées pour ce site et peuvent contenir des erreurs.
        Une coquille, un doute ? <a href={ISSUES_URL} target="_blank" rel="noreferrer">Signaler une erreur</a>.
      </p>
      <p>
        Énoncés et extraits : sujets du CRPE 2022 – 2026, © Ministère de l'Éducation nationale
        (<a href={SOURCE_URL} target="_blank" rel="noreferrer">devenirenseignant.gouv.fr</a>), réutilisés selon
        la <a href={LICENCE_URL} target="_blank" rel="noreferrer">Licence Ouverte / Etalab 2.0</a> ; illustrations
        de tiers retirées.
      </p>
      <p>
        Scratch est un projet de la Scratch Foundation, en collaboration avec le Lifelong Kindergarten Group du MIT
        Media Lab, disponible gratuitement sur <a href="https://scratch.mit.edu" target="_blank" rel="noreferrer">scratch.mit.edu</a>.
        Ce site n'est ni affilié à la Scratch Foundation ni approuvé par elle.
      </p>
      <p>
        Code sous licence MIT · éditeur de blocs <a href="https://github.com/RaspberryPiFoundation/blockly" target="_blank" rel="noreferrer">Blockly</a> (Apache 2.0) ·{' '}
        <a href={REPO_URL} target="_blank" rel="noreferrer">code source sur GitHub</a>
      </p>
    </footer>
  )
}
