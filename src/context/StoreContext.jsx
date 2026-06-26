import { createContext, useContext, useState, useEffect } from 'react'
import { INITIAL_SHELVES, INITIAL_BOOKS } from '../data/mock'

const StoreContext = createContext(null)

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [shelves, setShelves] = useState(() => load('shelves', INITIAL_SHELVES))
  const [books, setBooks] = useState(() => load('books', INITIAL_BOOKS))
  const [adminUser, setAdminUser] = useState(() => load('adminUser', null))

  useEffect(() => { localStorage.setItem('shelves', JSON.stringify(shelves)) }, [shelves])
  useEffect(() => { localStorage.setItem('books', JSON.stringify(books)) }, [books])
  useEffect(() => { localStorage.setItem('adminUser', JSON.stringify(adminUser)) }, [adminUser])

  // ── 서가 ──
  const addShelf = (shelf) => {
    setShelves(prev => [...prev, { ...shelf, id: shelf.id || `SHELF-${Date.now()}` }])
  }
  const updateShelf = (id, data) => {
    setShelves(prev => prev.map(s => s.id === id ? { ...s, ...data } : s))
  }
  const deleteShelf = (id) => {
    setShelves(prev => prev.filter(s => s.id !== id))
    setBooks(prev => prev.filter(b => b.shelfId !== id))
  }
  const getShelf = (id) => shelves.find(s => s.id === id)

  // ── 도서 ──
  const addBook = (book) => {
    setBooks(prev => [...prev, { ...book, id: book.id || `book-${Date.now()}` }])
  }
  const updateBook = (id, data) => {
    setBooks(prev => prev.map(b => b.id === id ? { ...b, ...data } : b))
  }
  const deleteBook = (id) => {
    setBooks(prev => prev.filter(b => b.id !== id))
  }
  const getBook = (id) => books.find(b => b.id === id)
  const getBooksByShelf = (shelfId) => books.filter(b => b.shelfId === shelfId)
  const moveBook = (bookId, newShelfId, newPosition) => {
    setBooks(prev => prev.map(b =>
      b.id === bookId ? { ...b, shelfId: newShelfId, position: newPosition } : b
    ))
  }

  // ── 인증 ──
  const login = (id, pw) => {
    if (id === 'admin' && pw === '1234') {
      setAdminUser({ id, name: '강남점 관리자', store: '강남점' })
      return true
    }
    return false
  }
  const logout = () => setAdminUser(null)

  // ── 데이터 초기화 ──
  const resetData = () => {
    setShelves(INITIAL_SHELVES)
    setBooks(INITIAL_BOOKS)
  }

  return (
    <StoreContext.Provider value={{
      shelves, books, adminUser,
      addShelf, updateShelf, deleteShelf, getShelf,
      addBook, updateBook, deleteBook, getBook, getBooksByShelf, moveBook,
      login, logout, resetData,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
