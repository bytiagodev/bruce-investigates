import { useContext } from 'react'
import BookContext from '../bookContext'
import text from '../data/text'
import { asset } from '../utils/asset'

export default function LastPage({ ref }) {
  const { language, readAgain } = useContext(BookContext)
  const t = text[language]

  return (
    <div ref={ref} className="page last">
      <div className="picture">
        <img src={asset('images/bruce-back.webp')} alt={t.endAlt} />
      </div>
      <div className="band">
        <p className="end">{t.end}</p>
        <button type="button" onClick={readAgain}>
          {t.again}
        </button>
        <p className="credits">{t.credits}</p>
      </div>
    </div>
  )
}
