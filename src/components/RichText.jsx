/** Mise en forme minimale : paragraphes, listes « - », **gras** et *italique*. */
function inline(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean)
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={key}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={key}>{part.slice(1, -1)}</em>
    return part
  })
}

export default function RichText({ text, className = '' }) {
  if (!text) return null
  const blocks = text.trim().split(/\n\s*\n/)
  return (
    <div className={`rich ${className}`}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n')
        const items = lines.filter((l) => /^\s*- /.test(l))
        if (items.length && items.length === lines.filter((l) => l.trim()).length) {
          return (
            <ul key={bi}>
              {items.map((l, li) => <li key={li}>{inline(l.replace(/^\s*- /, ''), `${bi}-${li}`)}</li>)}
            </ul>
          )
        }
        if (items.length) {
          // paragraphe suivi d'une liste
          const head = lines.filter((l) => !/^\s*- /.test(l))
          return (
            <div key={bi}>
              <p>{inline(head.join(' '), `${bi}-h`)}</p>
              <ul>{items.map((l, li) => <li key={li}>{inline(l.replace(/^\s*- /, ''), `${bi}-${li}`)}</li>)}</ul>
            </div>
          )
        }
        return (
          <p key={bi}>
            {lines.map((l, li) => (
              <span key={li}>
                {li > 0 && <br />}
                {inline(l, `${bi}-${li}`)}
              </span>
            ))}
          </p>
        )
      })}
    </div>
  )
}
