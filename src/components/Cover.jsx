import { useContext } from 'react'
import BookContext from '../bookContext'
import text from '../data/text'
import { asset } from '../utils/asset'

export default function Cover({ ref }) {
  const { language, read } = useContext(BookContext)
  const t = text[language]

  return (
    <div ref={ref} className="page cover">
      <div className="picture">
        <img src={asset('images/cover.webp')} alt={t.coverAlt} />
      </div>
      <div className="band">
        <h1>{t.title}</h1>
        <div className="choices">
          <button type="button" lang="en" data-read="en" onClick={() => read('en')}>
            Read in English
          </button>
          <button type="button" lang="pt" data-read="pt" onClick={() => read('pt')}>
            Ler em português
          </button>
        </div>
      </div>
    </div>
  )
}
