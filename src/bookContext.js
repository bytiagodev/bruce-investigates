import { createContext } from 'react'

/*
  The page-turn library copies the pages it is given and keeps them, so new
  props would never reach them. Context does: a page reads the language from
  here and changes its words in place, without the book being built again.
*/
const BookContext = createContext(null)

export default BookContext
