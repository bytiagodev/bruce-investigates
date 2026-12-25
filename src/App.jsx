import { useEffect, useState } from 'react'
import Book from './components/Book'
import text from './data/text'

export default function App() {
  // The cover opens in the browser's language. The reader picks on the cover.
  const [language, setLanguage] = useState(() =>
    /^pt/i.test(navigator.language) ? 'pt' : 'en'
  )

  useEffect(() => {
    document.documentElement.lang = language
    document.title = text[language].title
  }, [language])

  return <Book language={language} setLanguage={setLanguage} />
}
