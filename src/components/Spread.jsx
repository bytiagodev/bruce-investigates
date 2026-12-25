import { useContext } from 'react'
import BookContext from '../bookContext'
import { asset } from '../utils/asset'

export default function Spread({ ref, spread }) {
  const { language } = useContext(BookContext)
  const src = asset(spread.image)
  const lines = spread[language]

  return (
    <div ref={ref} className="page">
      <div className={spread.twoScenes ? 'picture picture--two' : 'picture'}>
        {/* focus: the part of the picture that a phone keeps when it crops */}
        <img
          src={src}
          alt={spread.alt[language]}
          style={{ objectPosition: `${spread.focus}% 50%` }}
        />
        {/* Two scenes in one picture: a phone shows each half on its own. */}
        {spread.twoScenes && <img src={src} alt="" />}
      </div>
      <div className="words">
        {lines.map((line, i) => (
          <p
            key={i}
            className={spread.closing && i === lines.length - 1 ? 'closing' : undefined}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}
