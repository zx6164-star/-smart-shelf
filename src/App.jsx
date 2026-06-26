import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import ShelfPage from './pages/customer/ShelfPage'
import BookDetail from './pages/customer/BookDetail'
import AdminLogin from './pages/admin/AdminLogin'
import AdminShelves from './pages/admin/AdminShelves'
import AdminShelfDetail from './pages/admin/AdminShelfDetail'
import AdminAddBook from './pages/admin/AdminAddBook'
import AdminAddShelf from './pages/admin/AdminAddShelf'

export default function App() {
  return (
    <Routes>
      {/* 홈 — QR 데모 허브 */}
      <Route path="/" element={<Home />} />

      {/* 고객 동선 */}
      <Route path="/shelf/:shelfId" element={<ShelfPage />} />
      <Route path="/shelf/:shelfId/book/:bookId" element={<BookDetail />} />

      {/* 관리자 동선 */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/shelves" element={<AdminShelves />} />
      <Route path="/admin/shelves/new" element={<AdminAddShelf />} />
      <Route path="/admin/shelves/:shelfId" element={<AdminShelfDetail />} />
      <Route path="/admin/shelves/:shelfId/add" element={<AdminAddBook />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
