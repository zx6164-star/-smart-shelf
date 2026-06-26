import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { STORE } from '../../data/mock'
import StockBadge from '../../components/StockBadge'
import { ToastContainer, toast } from '../../components/Toast'

const TABS = [
  { key: 'desc',   label: '책 소개' },
  { key: 'info',   label: '상세 정보' },
  { key: 'review', label: '리뷰' },
]

export default function BookDetail() {
  const { shelfId, bookId } = useParams()
  const navigate = useNavigate()
  const { getBook, getShelf, books } = useStore()

  const book = getBook(bookId)
  const shelf = getShelf(shelfId)
  const [tab, setTab] = useState('desc')
  const [wished, setWished] = useState(false)

  if (!book) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">📕</div>
          <h3>도서를 찾을 수 없습니다</h3>
          <button className="btn btn-primary" style={{ width: 'auto', padding: '12px 24px' }} onClick={() => navigate(-1)}>뒤로</button>
        </div>
      </div>
    )
  }

  const relatedBooks = (book.related || []).map(id => books.find(b => b.id === id)).filter(Boolean)

  const handleWish = () => {
    setWished(p => !p)
    toast(wished ? '위시리스트에서 제거했습니다' : '위시리스트에 추가했습니다 ♡')
  }

  const handleBuy = () => {
    toast('온라인 구매 페이지로 이동합니다')
  }

  return (
    <div className="page">
      <ToastContainer />

      {/* 앱바 */}
      <div className="app-bar">
        <button className="bar-back" onClick={() => navigate(`/shelf/${shelfId}`)}>←</button>
        <span className="bar-title">도서 상세</span>
        <button
          className="bar-action"
          onClick={handleWish}
          style={{ color: wished ? '#FFD166' : 'rgba(255,255,255,.7)', fontSize: 18 }}
        >{wished ? '♥' : '♡'}</button>
      </div>

      <div className="page-content">
        {/* 히어로 */}
        <div style={{
          background: 'linear-gradient(160deg, var(--g900) 0%, #1a2e40 100%)',
          padding: '24px 18px', display: 'flex', gap: 18, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 96, height: 136, borderRadius: 6, flexShrink: 0,
            background: book.coverColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 44,
            boxShadow: '4px 8px 24px rgba(0,0,0,.45)',
          }}>{book.cover}</div>
          <div style={{ color: '#fff', flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.1em', color: 'var(--g200)', textTransform: 'uppercase', marginBottom: 8 }}>
              {book.category}
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-.02em', marginBottom: 6 }}>
              {book.title}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', marginBottom: 12 }}>
              {book.author}{book.translator ? ` · ${book.translator} 옮김` : ''}
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#FFD166', fontVariantNumeric: 'tabular-nums' }}>
              ₩{book.price.toLocaleString()}
              <span style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,.4)', marginLeft: 6 }}>
                {book.publisher}
              </span>
            </div>
            <div style={{ marginTop: 8 }}>
              <StockBadge stock={book.stock} stockQty={book.stockQty} statusLabel={book.statusLabel} />
            </div>
          </div>
        </div>

        {/* 위치 안내 */}
        {shelf && (
          <div style={{
            background: 'var(--g700)', padding: '10px 18px',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 13, color: 'var(--g200)',
          }}>
            <span>📍</span>
            <span>
              {STORE.name} · {shelf.floor} · {shelf.zone} ·{' '}
              <strong style={{ color: '#fff' }}>서가 {shelf.id}</strong>
            </span>
          </div>
        )}

        {/* 탭 */}
        <div style={{ background: 'var(--card)' }}>
          <div style={{
            display: 'flex', borderBottom: '2px solid var(--rule)',
            padding: '0 4px',
          }}>
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  flex: 1, padding: '13px 4px',
                  fontSize: 13, fontWeight: 700,
                  color: tab === t.key ? 'var(--g700)' : 'var(--ink3)',
                  borderBottom: `2px solid ${tab === t.key ? 'var(--g700)' : 'transparent'}`,
                  marginBottom: -2,
                  transition: 'all .15s',
                }}
              >{t.key === 'review' ? `${t.label} (${book.reviews?.length ?? 0})` : t.label}</button>
            ))}
          </div>

          {/* 책 소개 */}
          {tab === 'desc' && (
            <div style={{ padding: '18px 18px 22px' }}>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--ink2)' }}>
                {book.description}
              </p>
              {book.authorBio && (
                <>
                  <div style={{ height: 1, background: 'var(--rule)', margin: '18px 0' }} />
                  <div className="section-label" style={{ marginBottom: 10 }}>저자 소개</div>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--ink3)' }}>
                    {book.authorBio}
                  </p>
                </>
              )}
            </div>
          )}

          {/* 상세 정보 */}
          {tab === 'info' && (
            <div style={{ padding: '8px 18px 18px' }}>
              {[
                { key: '출판사', val: book.publisher },
                { key: '출간일', val: book.publishedAt },
                { key: '페이지', val: `${book.pages}쪽` },
                { key: 'ISBN',   val: book.isbn },
                { key: '분류',   val: book.category },
                { key: '서가 위치', val: `${shelfId} · ${book.position}` },
              ].map(({ key, val }) => (
                <div key={key} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '11px 0', borderBottom: '1px solid var(--rule)',
                  fontSize: 13,
                }}>
                  <span style={{ color: 'var(--ink3)', fontWeight: 600 }}>{key}</span>
                  <span style={{ color: 'var(--ink)', fontWeight: 600, textAlign: 'right', maxWidth: '60%' }}>{val}</span>
                </div>
              ))}
            </div>
          )}

          {/* 리뷰 */}
          {tab === 'review' && (
            <div style={{ padding: '16px 18px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 18 }}>
                <span style={{ fontSize: 40, fontWeight: 800, color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' }}>
                  {book.rating}
                </span>
                <div>
                  <div className="stars" style={{ fontSize: 20 }}>
                    {'★'.repeat(Math.round(book.rating))}{'☆'.repeat(5 - Math.round(book.rating))}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>
                    {book.reviewCount.toLocaleString()}명 참여
                  </div>
                </div>
              </div>
              {(book.reviews || []).map(r => (
                <div key={r.id} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: '1px solid var(--rule)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--ink3)' }}>{r.date}</span>
                  </div>
                  <div className="stars" style={{ fontSize: 13, marginBottom: 6 }}>
                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--ink2)', lineHeight: 1.6 }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 추천 도서 */}
        {relatedBooks.length > 0 && (
          <div style={{ padding: '20px 18px' }}>
            <div className="section-label" style={{ marginBottom: 14 }}>함께 보면 좋은 도서</div>
            <div className="hide-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto' }}>
              {relatedBooks.map(rb => (
                <Link
                  key={rb.id}
                  to={`/shelf/${shelfId}/book/${rb.id}`}
                  style={{ flexShrink: 0, width: 100, textDecoration: 'none' }}
                >
                  <div style={{
                    width: 100, height: 140, borderRadius: 6,
                    background: rb.coverColor,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 36, marginBottom: 8,
                  }}>{rb.cover}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.3 }}>{rb.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--g700)', fontWeight: 700, marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>
                    ₩{rb.price.toLocaleString()}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 하단 여백 (sticky 버튼 높이) */}
        <div style={{ height: 80 }} />
      </div>

      {/* 구매 버튼 (sticky) */}
      <div style={{
        position: 'sticky', bottom: 0,
        background: 'var(--card)', borderTop: '1px solid var(--rule)',
        padding: '12px 16px', display: 'flex', gap: 8,
      }}>
        <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={handleWish}>
          {wished ? '♥ 저장됨' : '♡ 위시리스트'}
        </button>
        <button className="btn btn-gold btn-sm" style={{ flex: 2 }} onClick={handleBuy}>
          온라인 구매 →
        </button>
      </div>
    </div>
  )
}
