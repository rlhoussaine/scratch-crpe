import { getCategoryColor } from '../utils/colors'
import './Block.css'

function pathStartsWith(full, prefix) {
  if (!full || full.length < prefix.length) return false
  return prefix.every((v, i) => full[i] === v)
}

function ExprDisplay({ val }) {
  if (val == null) return <span>0</span>
  if (typeof val === 'number' || typeof val === 'string') return <span>{val}</span>
  if (typeof val === 'boolean') return <span className="block-boolean">{val ? 'vrai' : 'faux'}</span>
  if (val.type === 'variable') return <span className="block-reporter">{val.name}</span>
  if (val.type === 'op') {
    if (val.op === 'sqrt') {
      return <span className="block-reporter-op">&#8730;(<ExprDisplay val={val.left} />)</span>
    }
    return (
      <span className="block-reporter-op">
        <ExprDisplay val={val.left} /> {val.op} <ExprDisplay val={val.right} />
      </span>
    )
  }
  if (val.type === 'comp') {
    return (
      <span className="block-boolean">
        <ExprDisplay val={val.left} /> {val.op} <ExprDisplay val={val.right} />
      </span>
    )
  }
  return <span>{JSON.stringify(val)}</span>
}

function ArgDisplay({ val }) {
  if (val && typeof val === 'object') {
    return <ExprDisplay val={val} />
  }
  return <span>{String(val)}</span>
}

function ConditionDisplay({ cond }) {
  if (typeof cond === 'boolean') return <span className="block-boolean">{cond ? 'vrai' : 'faux'}</span>
  if (typeof cond === 'number') return <span>{cond}</span>
  if (cond && typeof cond === 'object') {
    if (cond.type === 'variable') return <span className="block-reporter">{cond.name}</span>
    if (cond.type === 'comp') {
      return (
        <span className="block-boolean">
          <ExprDisplay val={cond.left} /> {cond.op} <ExprDisplay val={cond.right} />
        </span>
      )
    }
    if (cond.type === 'et') {
      return <span className="block-boolean"><ConditionDisplay cond={cond.left} /> et <ConditionDisplay cond={cond.right} /></span>
    }
    if (cond.type === 'ou') {
      return <span className="block-boolean"><ConditionDisplay cond={cond.left} /> ou <ConditionDisplay cond={cond.right} /></span>
    }
    if (cond.type === 'non') {
      return <span className="block-boolean">non <ConditionDisplay cond={cond.cond} /></span>
    }
  }
  return <span>{JSON.stringify(cond)}</span>
}

const LABELS = {
  avancer: (args) => <>avancer de <ArgDisplay val={args[0]} /> pas</>,
  reculer: (args) => <>reculer de <ArgDisplay val={args[0]} /> pas</>,
  tournerDroite: (args) => <>tourner &#8635; de <ArgDisplay val={args[0]} /> degr&eacute;s</>,
  tournerGauche: (args) => <>tourner &#8634; de <ArgDisplay val={args[0]} /> degr&eacute;s</>,
  allerA: (args) => <>aller &agrave; x: <ArgDisplay val={args[0]} /> y: <ArgDisplay val={args[1]} /></>,
  orienter: (args) => <>s&apos;orienter &agrave; <ArgDisplay val={args[0]} /></>,
  styloPoser: () => "stylo en position d'écriture",
  styloRelever: () => 'relever le stylo',
  setCouleur: (args) => <>mettre la couleur du stylo &agrave; <ArgDisplay val={args[0]} /></>,
  setEpaisseur: (args) => <>mettre la taille du stylo &agrave; <ArgDisplay val={args[0]} /></>,
  repeter: (args) => <>r&eacute;p&eacute;ter <ArgDisplay val={args[0]} /> fois</>,
  repeterJusqua: (args) => <>r&eacute;p&eacute;ter jusqu&apos;&agrave; <ConditionDisplay cond={args[0]} /></>,
  si: (args) => <>si <ConditionDisplay cond={args[0]} /> alors</>,
  siSinon: (args) => <>si <ConditionDisplay cond={args[0]} /> alors</>,
  mettreVariable: (args) => <>mettre {args[0]} &agrave; <ArgDisplay val={args[1]} /></>,
  mettreVariableOp: (args) => <>mettre {args[0]} &agrave; <ExprDisplay val={args[1]} /> {args[2]} <ExprDisplay val={args[3]} /></>,
  mettreVariableComp: (args) => <>mettre {args[0]} &agrave; <ExprDisplay val={args[1]} /> {args[2]} <ExprDisplay val={args[3]} /></>,
  ajouterVariable: (args) => <>ajouter <ArgDisplay val={args[1]} /> &agrave; {args[0]}</>,
  ajouterX: (args) => <>ajouter <ArgDisplay val={args[0]} /> &agrave; x</>,
  ajouterY: (args) => <>ajouter <ArgDisplay val={args[0]} /> &agrave; y</>,
  definirBloc: (args) => <>d&eacute;finir {args[0]}</>,
  appelerBloc: (args) => <>{args[0]}</>,
  effacer: () => 'tout effacer',
  demander: (args) => <>demander {args[0]} (d&eacute;faut : <ArgDisplay val={args[1]} />)</>,
  dire: (args) => <>dire <ExprDisplay val={args[0]} /></>,
}

const C_SHAPE_BLOCKS = ['repeter', 'definirBloc', 'si', 'repeterJusqua']

export default function Block({ block, depth = 0, activePath, blockPath = [] }) {
  const { type, args = [], category = 'motion', body } = block
  const color = type === 'dire' ? '#9966FF' : getCategoryColor(category)
  const labelFn = LABELS[type]
  const label = labelFn ? labelFn(args) : type
  const isActive = pathStartsWith(activePath, blockPath)

  if (type === 'siSinon') {
    return (
      <div className={`block block-c ${isActive ? 'block-active' : ''}`} style={{ '--block-color': color }}>
        <div className="block-header">{label}</div>
        <div className="block-body">
          {(body || []).map((child, i) => (
            <Block
              key={i}
              block={child}
              depth={depth + 1}
              activePath={activePath}
              blockPath={[...blockPath, 'body', i]}
            />
          ))}
        </div>
        <div className="block-else-header">sinon</div>
        <div className="block-body">
          {(block.elseBody || []).map((child, i) => (
            <Block
              key={i}
              block={child}
              depth={depth + 1}
              activePath={activePath}
              blockPath={[...blockPath, 'elseBody', i]}
            />
          ))}
        </div>
        <div className="block-footer" />
      </div>
    )
  }

  if (C_SHAPE_BLOCKS.includes(type)) {
    return (
      <div className={`block block-c ${isActive ? 'block-active' : ''}`} style={{ '--block-color': color }}>
        <div className="block-header">{label}</div>
        <div className="block-body">
          {(body || []).map((child, i) => (
            <Block
              key={i}
              block={child}
              depth={depth + 1}
              activePath={activePath}
              blockPath={[...blockPath, 'body', i]}
            />
          ))}
        </div>
        <div className="block-footer" />
      </div>
    )
  }

  return (
    <div className={`block block-stack ${isActive ? 'block-active' : ''}`} style={{ '--block-color': color }}>
      {label}
    </div>
  )
}
