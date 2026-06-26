import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { STORE } from '../../data/mock'
import StockBadge from '../../components/StockBadge'
import { ToastContainer } from '../../components/Toast'

const FILTERS = [
  { key: 'all',       label: '전체' },
  { key: 'available', label: '재고 있음' },
  { key: 'new',       label: '신간' },
]

const SORT_OPTIONS = [
  { key: 'default', label: '기본' },
  { key: 'price-asc', label: '가격 낮은순' },
  { key: 'price-desc', label: '가격 높은순' },
  { key: 'rating', label: '평점순' },
]

export default function ShelfPage() {
  const { shelfId } = useParams()
  const navigate = useNavigate()
  const { getShelf, getBooksByShelf } = useStore()

  const shelf = getShelf(shelfId)
  const allBooks = getBooksByShelf(shelfId)

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('default')
  const [showSort, setShowSort] = useState(false)

  if (!shelf) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>서가를 찾을 수 없습니다</h3>
          <p>QR 코드가 올바른지 확인하거나<br />매장 직원에게 문의하세요</p>
          <button className="btn btn-primary" style={{ marginTop: 8, width: 'auto', padding: '12px 24px' }} onClick={() => navigate('/')}>홈으로</button>
        </div>
      </div>
    )
  }

  let books = [...allBooks]
  if (query) books = books.filter(b =>
    b.title.includes(query) || b.author.includes(query)
  )
  if (filter === 'available') books = books.filter(b => b.stock !== 'out')
  if (sort === 'price-asc')  books.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') books.sort((a, b) => b.price - a.price)
  if (sort === 'rating')     books.sort((a, b) => b.rating - a.rating)

  return (
    <div className="page">
      <ToastContainer />

      {/* 히어로 헤더 */}
      <div style={{
        background: 'linear-gradient(160deg, var(--g700) 0%, var(--g900) 100%)',
        padding: '20px 18px 24px', color: '#fff', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'rgba(255,255,255,.12)', color: '#fff',
              width: 32, height: 32, borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
            }}
          >←</button>
          <div style={{ fontSize: 13, fontWeight: 700 }}>교보문고 스마트 서가</div>
        </div>

        {/* 위치 뱃지 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
          {[STORE.name, shelf.floor, `${shelf.zone}`, `서가 ${shelf.id}`].map(t => (
            <span key={t} style={{
              background: 'rgba(255,255,255,.13)',
              borderRadius: 20, padding: '4px 10px',
              fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,.9)',
            }}>{t}</span>
          ))}
        </div>

        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-.02em', marginBottom: 4 }}>
          {shelf.name}
        </div>
        <div style={{ fontSize: 13, color: 'var(--g200)' }}>{shelf.description}</div>

        {/* 통계 */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
          borderTop: '1px solid rgba(255,255,255,.12)',
          marginTop: 16, paddingTop: 14,
        }}>
          {[
            { num: allBooks.length, label: '진열 도서' },
            { num: allBooks.filter(b => b.stock === 'available').length, label: '재고 있음' },
            { num: allBooks.filter(b => b.rating >= 4.5).length, label: '평점 4.5↑' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{num}</div>
              <div style={{ fontSize: 10, fontWeight: 600, opacity: .6, marginTop: 2, letterSpacing: '.05em' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 검색 바 */}
      <div style={{ background: 'var(--g900)', padding: '10px 14px', flexShrink: 0 }}>
        <input
          type="text"
          placeholder="제목, 저자 검색…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{
            background: 'rgba(255,255,255,.1)', border: '1.5px solid transparent',
            color: '#fff', fontSize: 14, padding: '10px 14px',
            borderRadius: 8, width: '100%',
          }}
        />
      </div>

      {/* 필터·정렬 */}
      <div style={{
        background: 'var(--card)', borderBottom: '1px solid var(--rule)',
        padding: '10px 14px', display: 'flex', alignItems: 'center',
        gap: 6, flexShrink: 0,
      }}>
        <div className="hide-scroll" style={{ display: 'flex', gap: 6, flex: 1, overflowX: 'auto' }}>
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                flexShrink: 0, padding: '5px 12px',
                borderRadius: 20, fontSize: 12, fontWeight: 600,
                background: filter === f.key ? 'var(--g700)' : 'none',
                color: filter === f.key ? '#fff' : 'var(--ink2)',
                border: `1.5px solid ${filter === f.key ? 'var(--g700)' : 'var(--rule)'}`,
                transition: 'all .15s',
              }}
            >{f.label}</button>
          ))}
        </div>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <button
            onClick={() => setShowSort(p => !p)}
            style={{
              fontSize: 12, fontWeight: 600, color: 'var(--ink3)',
              padding: '5px 10px', borderRadius: 6, border: '1.5px solid var(--rule)',
            }}
          >
            {SORT_OPTIONS.find(s => s.key === sort)?.label} ↕
          </button>
          {showSort && (
            <div style={{
              position: 'absolute', right: 0, top: '110%', zIndex: 50,
              background: '#fff', border: '1px solid var(--rule)',
              borderRadius: 8, boxShadow: '0 4px 20px rgba(0,0,0,.12)',
              overflow: 'hidden', minWidth: 130,
            }}>
              {SORT_OPTIONS.map(opt => (
                <button
                  key={opt.key}
                  onClick={() => { setSort(opt.key); setShowSort(false) }}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '11px 14px', fontSize: 13, fontWeight: 600,
                    color: sort === opt.key ? 'var(--g700)' : 'var(--ink)',
                    background: sort === opt.key ? 'var(--g100)' : 'transparent',
                  }}
                >{opt.label}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 도서 목록 */}
      <div className="page-content" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {books.length === 0 ? (
          <div className="empty-state" style={{ paddingTop: 40 }}>
            <div className="empty-icon">📭</div>
            <h3>검색 결과가 없습니다</h3>
            <p>다른 키워드로 검색해보세요</p>
          </div>
        ) : books.map(book => (
          <Link
            key={book.id}
            to={`/shelf/${shelfId}/book/${book.id}`}
            style={{ textDecoration: 'none' }}
          >
            <div className="card" style={{
              padding: '14px', display: 'flex', gap: 12,
              transition: 'border-color .15s',
            }}>
              {/* 표지 */}
              <div style={{
                width: 64, height: 90, borderRadius: 4, flexShrink: 0,
                background: book.coverColor,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
              }}>{book.cover}</div>

              {/* 정보 */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.35, marginBottom: 3 }}>
                  {book.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginBottom: 6 }}>
                  {book.author} · {book.publisher}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--g700)', fontVariantNumeric: 'tabular-nums' }}>
                    ₩{book.price.toLocaleString()}
                  </span>
                  {book.position && (
                    <span style={{ fontSize: 11, color: 'var(--ink3)', background: '#F5F4F0', padding: '2px 7px', borderRadius: 3 }}>
                      {book.position}
                    </span>
                  )}
                  <StockBadge stock={book.stock} stockQty={book.stockQty} statusLabel={book.statusLabel} />
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 5 }}>
                  <span className="stars">{'★'.repeat(Math.round(book.rating))}</span>
                  {' '}{book.rating} ({book.reviewCount.toLocaleString()}명)
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
