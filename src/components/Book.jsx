import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import HTMLFlipBook from 'react-pageflip'
import BookContext from '../bookContext'
import Cover from './Cover'
import LastPage from './LastPage'
import Spread from './Spread'
import spreads from '../data/spreads'
import text from '../data/text'
import pageLayout from '../utils/layout'
import { playPageTurn } from '../utils/pageSound'

// Page 0 is the cover, 1 to 13 are the spreads, and the last one closes the book.
const LAST = spreads.length + 1

// Made once: the language reaches the pages through BookContext.
const pages = [
  <Cover key="cover" />,
  ...spreads.map((spread) => <Spread key={spread.id} spread={spread} />),
  <LastPage key="last" />,
]

// Not innerWidth: when a phone turns upright, that still counts the wide book.
const windowLayout = () => {
  const { clientWidth, clientHeight } = document.documentElement
  return pageLayout(clientWidth, clientHeight)
}

export default function Book({ language, setLanguage }) {
  const root = useRef(null)
  const flipBook = useRef(null)
  const nextButton = useRef(null)
  const opening = useRef(false)
  const [page, setPage] = useState(0)
  const [soundOn, setSoundOn] = useState(true)
  const [layout, setLayout] = useState(windowLayout)
  // The size and motion the book is made with. Later sizes are set below.
  const [first] = useState(() => ({
    ...layout,
    calm: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  }))

  const t = text[language]
  const spread = spreads[page - 1]
  const turner = () => flipBook.current?.pageFlip()

  const read = useCallback(
    (chosen) => {
      // The words change first, so the page that turns is already right.
      flushSync(() => setLanguage(chosen))
      flipBook.current.pageFlip().flipNext()
      opening.current = true
    },
    [setLanguage]
  )

  const readAgain = useCallback(() => {
    flipBook.current.pageFlip().turnToPage(0)
    // The library shows the cover a frame or two later, and a hidden button
    // cannot take focus. So this tries on each frame until it can.
    const { lang } = document.documentElement
    const focusCover = (tries) => {
      const button = root.current?.querySelector(`[data-read="${lang}"]`)
      button?.focus({ focusVisible: false })
      if (button && document.activeElement !== button && tries > 0) {
        requestAnimationFrame(() => focusCover(tries - 1))
      }
    }
    requestAnimationFrame(() => focusCover(10))
  }, [])

  const book = useMemo(() => ({ language, read, readAgain }), [language, read, readAgain])

  const handleFlip = useCallback((e) => setPage(e.data), [])

  // The language buttons leave with the cover, so the focus moves to Next,
  // which only shows once the first page is open.
  useEffect(() => {
    if (page === 0 || !opening.current) return
    opening.current = false
    nextButton.current.focus({ focusVisible: false })
  }, [page])

  // One paper sound for each page that turns, and none when the book opens.
  const heard = useRef(0)
  useEffect(() => {
    if (heard.current === page) return
    heard.current = page
    if (soundOn) playPageTurn()
  }, [page, soundOn])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight') flipBook.current?.pageFlip()?.flipNext()
      if (e.key === 'ArrowLeft') flipBook.current?.pageFlip()?.flipPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    const measure = () =>
      setLayout((old) => {
        const next = windowLayout()
        const same = Object.keys(next).every((key) => next[key] === old[key])
        return same ? old : next
      })
    window.addEventListener('resize', measure)
    // The old size can bring up a scrollbar for a moment. When it goes, the
    // page gets wider without a resize event, so the page is watched as well.
    const observer = new ResizeObserver(measure)
    observer.observe(document.documentElement)
    return () => {
      window.removeEventListener('resize', measure)
      observer.disconnect()
    }
  }, [])

  // The library's animation loop never stops, so making a new book for each
  // window size would leave the old ones running. This one changes size.
  useEffect(() => {
    const flip = flipBook.current?.pageFlip()
    if (!flip?.getRender()) return
    Object.assign(flip.getSettings(), { width: layout.width, height: layout.height })
    const element = root.current.querySelector('.stf__parent')
    element.style.minWidth = `${layout.width}px`
    element.style.minHeight = `${layout.height}px`
    flip.update()
  }, [layout])

  const other = language === 'en' ? 'pt' : 'en'

  return (
    <BookContext.Provider value={book}>
      <main
        ref={root}
        className={`book book--${layout.kind}`}
        style={{
          width: layout.width,
          height: layout.height,
          '--picture-width': `${layout.pictureWidth}px`,
          '--picture-height': `${layout.pictureHeight}px`,
          '--text': `${layout.text}px`,
          '--title': `${layout.title}px`,
        }}
      >
        <HTMLFlipBook
          ref={flipBook}
          className="pages"
          size="fixed"
          width={first.width}
          height={first.height}
          autoSize={false}
          usePortrait={true}
          showCover={false}
          maxShadowOpacity={0.35}
          mobileScrollSupport={true}
          clickEventForward={true}
          // With less motion asked for, the page changes without turning.
          flippingTime={first.calm ? 1 : 650}
          showPageCorners={!first.calm}
          onFlip={handleFlip}
        >
          {pages}
        </HTMLFlipBook>
      </main>

      <nav aria-label={t.book} className={page === 0 ? 'controls controls--closed' : 'controls'}>
        <button type="button" onClick={() => turner()?.flipPrev()}>
          {t.back}
        </button>
        <span className="count">{spread && t.count(page, spreads.length)}</span>
        <button
          ref={nextButton}
          type="button"
          className={page === LAST ? 'gone' : undefined}
          onClick={() => turner()?.flipNext()}
        >
          {t.next}
        </button>
        <button type="button" className="plain" onClick={() => setSoundOn((on) => !on)}>
          {soundOn ? t.soundOn : t.soundOff}
        </button>
        <button
          type="button"
          className="plain plain--language"
          lang={other}
          onClick={() => setLanguage(other)}
        >
          {other === 'pt' ? 'Português' : 'English'}
        </button>
      </nav>

      {/* Reads each new page aloud to people who use a screen reader. */}
      <p className="visually-hidden" aria-live="polite">
        {spread && `${t.count(page, spreads.length)}. ${spread[language].join(' ')}`}
        {page === LAST && t.end}
      </p>
    </BookContext.Provider>
  )
}
