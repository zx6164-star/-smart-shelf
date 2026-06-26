import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import StockBadge from '../../components/StockBadge'
import AppBar from '../../components/AppBar'
import { ToastContainer, toast } from '../../components/Toast'

const STOCK_OPTIONS = [
  { value: 'available', label: '재고 있음' },
  { value: 'low', label: '재고 1~2권' },
  { value: 'out', label: '품절' },
]

export default function AdminShelfDetail() {
  const { shelfId } = useParams()
  const navigate = useNavigate()
  const { getShelf, getBooksByShelf, shelves, updateBook, deleteBook, moveBook, adminUser } = useStore()

  if (!adminUser) { navigate('/admin', { replace: true }); return null }

  const shelf = getShelf(shelfId)
  const books = getBooksByShelf(shelfId)
  const [editingId, setEditingId] = useState(null)
  const [editStock, setEditStock] = useState('')
  const [editPos, setEditPos] = useState('')
  const [moveTarget, setMoveTarget] = useState(null)
  const [moveShelfId, setMoveShelfId] = useState('')

  if (!shelf) {
    return (
      <div className="page">
        <AppBar title="서가 없음" backTo="/admin/shelves" />
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>서가를 찾을 수 없습니다</h3>
        </div>
      </div>
    )
  }

  const startEdit = (book) => {
    setEditingId(book.id)
    setEditStock(book.stock)
    setEditPos(book.position)
  }
  const saveEdit = (book) => {
    updateBook(book.id, { stock: editStock, position: editPos })
    setEditingId(null)
    toast('도서 정보가 수정되었습니다')
  }
  const handleDelete = (book) => {
    if (!window.confirm(`"${book.title}"을 이 서가에서 제거하시겠습니까?`)) return
    deleteBook(book.id)
    toast('도서가 제거되었습니다')
  }
  const handleMove = () => {
    if (!moveShelfId) { toast('이동할 서가를 선택하세요'); return }
    moveBook(moveTarget.id, moveShelfId, '1단')
    toast(`"${moveTarget.title}"을 ${moveShelfId}로 이동했습니다`)
    setMoveTarget(null)
    setMoveShelfId('')
  }

  const otherShelves = shelves.filter(s => s.id !== shelfId)

  return (
    <div className="page">
      <ToastContainer />
      <AppBar
        title={`${shelf.name} (${shelfId})`}
        backTo="/admin/shelves"
        action={{ label: '도서 등록', onClick: () => navigate(`/admin/shelves/${shelfId}/add`) }}
      />

      {/* 서가 요약 */}
      <div style={{ background: 'var(--g700)', padding: '12px 18px', color: '#fff', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'space-around', textAlign: 'center' }}>
          {[
            { num: books.length, label: '전체' },
            { num: books.filter(b => b.stock === 'available').length, label: '재고 있음' },
            { num: books.filter(b => b.stock === 'low').length, label: '소량' },
            { num: books.filter(b => b.stock === 'out').length, label: '품절' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div style={{ fontSize: 18, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{num}</div>
              <div style={{ fontSize: 10, color: 'var(--g200)', fontWeight: 600, marginTop: 1 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-content" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {books.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>등록된 도서가 없습니다</h3>
            <button
              className="btn btn-primary"
              style={{ width: 'auto', padding: '12px 24px' }}
              onClick={() => navigate(`/admin/shelves/${shelfId}/add`)}
            >도서 등록하기</button>
          </div>
        ) : books.map(book => (
          <div key={book.id} className="card" style={{ padding: 14 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: editingId === book.id ? 12 : 0 }}>
              <div style={{
                width: 52, height: 72, borderRadius: 4, flexShrink: 0,
                background: book.coverColor,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              }}>{book.cover}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.3 }}>
                  {book.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2, marginBottom: 6 }}>
                  {book.author}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  <StockBadge stock={book.stock} stockQty={book.stockQty} statusLabel={book.statusLabel} />
                  <span style={{ fontSize: 11, background: '#F5F4F0', padding: '2px 7px', borderRadius: 3, color: 'var(--ink3)' }}>
                    {book.position}
                  </span>
                </div>
              </div>
            </div>

            {/* 편집 모드 */}
            {editingId === book.id ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 10, borderTop: '1px solid var(--rule)' }}>
                <div className="field">
                  <label>재고 상태</label>
                  <select value={editStock} onChange={e => setEditStock(e.target.value)}>
                    {STOCK_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>진열 위치</label>
                  <select value={editPos} onChange={e => setEditPos(e.target.value)}>
                    {['1단', '2단', '3단', '4단'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => saveEdit(book)}>저장</button>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => setEditingId(null)}>취소</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                <button className="btn btn-outline btn-xs" style={{ flex: 1 }} onClick={() => startEdit(book)}>수정</button>
                <button className="btn btn-outline btn-xs" style={{ flex: 1 }} onClick={() => { setMoveTarget(book); setMoveShelfId('') }}>이동</button>
                <button className="btn btn-danger btn-xs" onClick={() => handleDelete(book)}>제거</button>
              </div>
            )}
          </div>
        ))}
        <div style={{ height: 20 }} />
      </div>

      {/* 도서 이동 모달 */}
      {moveTarget && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)',
          display: 'flex', alignItems: 'flex-end', zIndex: 200,
        }} onClick={() => setMoveTarget(null)}>
          <div
            style={{
              background: '#fff', width: '100%', borderRadius: '16px 16px 0 0',
              padding: '20px 18px 32px',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ width: 36, height: 4, background: 'var(--rule)', borderRadius: 2, margin: '0 auto 18px' }} />
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>도서 이동</div>
            <div style={{ fontSize: 13, color: 'var(--ink3)', marginBottom: 16 }}>
              <strong style={{ color: 'var(--ink)' }}>{moveTarget.title}</strong>을(를) 다른 서가로 이동합니다
            </div>
            <div className="field" style={{ marginBottom: 16 }}>
              <label>이동할 서가 선택</label>
              <select value={moveShelfId} onChange={e => setMoveShelfId(e.target.value)}>
                <option value="">-- 서가 선택 --</option>
                {otherShelves.map(s => (
                  <option key={s.id} value={s.id}>{s.id} · {s.name} ({s.floor})</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleMove}>이동 적용</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setMoveTarget(null)}>취소</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
