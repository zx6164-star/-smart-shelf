import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import AppBar from '../../components/AppBar'
import { ToastContainer, toast } from '../../components/Toast'

// ISBN 조회 목 데이터베이스
const ISBN_DB = {
  '9791164054367': { title: '불편한 편의점', author: '김호연', publisher: '나무옆의자', publishedAt: '2021-04-20', pages: 304, price: 14000, category: '한국 소설', cover: '📗', coverColor: '#E8F5E9' },
  '9788937460449': { title: '데미안', author: '헤르만 헤세', translator: '전영애', publisher: '민음사', publishedAt: '2000-08-05', pages: 204, price: 9000, category: '세계 문학', cover: '📘', coverColor: '#E3F2FD' },
  '9788936434588': { title: '아몬드', author: '손원평', publisher: '창비', publishedAt: '2017-03-08', pages: 264, price: 13000, category: '한국 소설', cover: '📕', coverColor: '#FCE4EC' },
  '9791162540640': { title: '채식주의자', author: '한강', publisher: '창비', publishedAt: '2007-10-30', pages: 247, price: 13000, category: '한국 소설', cover: '📙', coverColor: '#FFF8E1' },
  '9788934963394': { title: '82년생 김지영', author: '조남주', publisher: '민음사', publishedAt: '2016-10-14', pages: 200, price: 13800, category: '한국 소설', cover: '📒', coverColor: '#F3E5F5' },
}

const EMPTY = { isbn: '', title: '', author: '', translator: '', publisher: '', publishedAt: '', pages: '', price: '', category: '', cover: '📚', coverColor: '#E8F5E9', position: '1단', stock: 'available', description: '' }

export default function AdminAddBook() {
  const { shelfId } = useParams()
  const navigate = useNavigate()
  const { getShelf, addBook, adminUser } = useStore()

  if (!adminUser) { navigate('/admin', { replace: true }); return null }

  const shelf = getShelf(shelfId)
  const [form, setForm] = useState(EMPTY)
  const [isbnInput, setIsbnInput] = useState('')
  const [looking, setLooking] = useState(false)
  const [found, setFound] = useState(false)
  const [errors, setErrors] = useState({})

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const lookupISBN = () => {
    if (!isbnInput.trim()) { toast('ISBN을 입력하세요'); return }
    setLooking(true)
    setFound(false)
    setTimeout(() => {
      const data = ISBN_DB[isbnInput.trim()]
      if (data) {
        setForm(f => ({ ...f, ...data, isbn: isbnInput.trim() }))
        setFound(true)
        toast('도서 정보를 불러왔습니다 ✓')
      } else {
        toast('등록되지 않은 ISBN입니다. 직접 입력하세요')
        setForm(f => ({ ...f, isbn: isbnInput.trim() }))
      }
      setLooking(false)
    }, 700)
  }

  const validate = () => {
    const e = {}
    if (!form.title)   e.title = '제목을 입력하세요'
    if (!form.author)  e.author = '저자를 입력하세요'
    if (!form.price)   e.price = '가격을 입력하세요'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    addBook({
      ...form,
      price: Number(form.price),
      pages: Number(form.pages) || 0,
      shelfId,
      rating: 0,
      reviewCount: 0,
      reviews: [],
      related: [],
    })
    toast('도서가 등록되었습니다 ✓')
    navigate(`/admin/shelves/${shelfId}`)
  }

  const COVERS = ['📗', '📘', '📕', '📙', '📒', '📓', '📔', '📚']
  const COLORS = ['#E8F5E9', '#E3F2FD', '#FCE4EC', '#FFF8E1', '#F3E5F5', '#E0F7FA', '#FBE9E7', '#F9FBE7']

  return (
    <div className="page">
      <ToastContainer />
      <AppBar title={`도서 등록 — ${shelfId}`} backTo={`/admin/shelves/${shelfId}`} />

      <div className="page-content" style={{ padding: '14px 16px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* ISBN 조회 */}
          <div className="card" style={{ padding: 16 }}>
            <div className="section-label" style={{ marginBottom: 12 }}>ISBN으로 자동 조회</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div className="field" style={{ flex: 1 }}>
                <input
                  type="text"
                  placeholder="ISBN 13자리 입력"
                  value={isbnInput}
                  onChange={e => setIsbnInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); lookupISBN() } }}
                />
              </div>
              <button
                type="button"
                className="btn btn-green btn-sm"
                style={{ width: 'auto', padding: '12px 14px', flexShrink: 0 }}
                onClick={lookupISBN}
                disabled={looking}
              >{looking ? '조회 중…' : '조회'}</button>
            </div>
            {found && (
              <div style={{
                marginTop: 12, background: 'var(--g100)', border: '1.5px solid var(--g200)',
                borderRadius: 8, padding: '12px 14px',
                display: 'flex', gap: 10, alignItems: 'center',
              }}>
                <div style={{
                  width: 44, height: 60, borderRadius: 4,
                  background: form.coverColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                }}>{form.cover}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{form.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink3)' }}>{form.author} · {form.publisher}</div>
                  <div style={{ fontSize: 12, color: 'var(--ok)', fontWeight: 600, marginTop: 4 }}>✓ 정보 자동 입력됨</div>
                </div>
              </div>
            )}
          </div>

          {/* 도서 정보 */}
          <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="section-label">도서 정보</div>
            <div className="field">
              <label>제목 *</label>
              <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="도서 제목" className={errors.title ? 'error' : ''} />
              {errors.title && <span className="error-msg">{errors.title}</span>}
            </div>
            <div className="field">
              <label>저자 *</label>
              <input value={form.author} onChange={e => set('author', e.target.value)} placeholder="저자명" className={errors.author ? 'error' : ''} />
              {errors.author && <span className="error-msg">{errors.author}</span>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="field">
                <label>출판사</label>
                <input value={form.publisher} onChange={e => set('publisher', e.target.value)} placeholder="출판사" />
              </div>
              <div className="field">
                <label>가격 (원) *</label>
                <input type="number" value={form.price} onChange={e => set('price', e.target.value)} placeholder="15000" className={errors.price ? 'error' : ''} />
                {errors.price && <span className="error-msg">{errors.price}</span>}
              </div>
            </div>
            <div className="field">
              <label>카테고리</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}>
                {['한국 소설', '세계 문학', '경제·경영', '자기계발', '과학', '어린이'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="field">
              <label>책 소개</label>
              <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3} placeholder="도서 소개 (선택)" />
            </div>
          </div>

          {/* 표지 선택 */}
          <div className="card" style={{ padding: 16 }}>
            <div className="section-label" style={{ marginBottom: 12 }}>표지 이모지 선택</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {COVERS.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => { set('cover', c); set('coverColor', COLORS[i]) }}
                  style={{
                    width: 44, height: 52, borderRadius: 6, fontSize: 22,
                    background: COLORS[i],
                    border: form.cover === c ? '2.5px solid var(--g700)' : '2px solid transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >{c}</button>
              ))}
            </div>
          </div>

          {/* 서가 배정 */}
          <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="section-label">서가 배정</div>
            <div style={{
              background: 'var(--g100)', borderRadius: 8, padding: '10px 14px',
              fontSize: 14, fontWeight: 700, color: 'var(--g700)',
            }}>
              📚 {shelf?.name ?? shelfId} ({shelf?.floor} · {shelf?.zone})
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="field">
                <label>진열 위치 (단)</label>
                <select value={form.position} onChange={e => set('position', e.target.value)}>
                  {['1단', '2단', '3단', '4단'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="field">
                <label>재고 상태</label>
                <select value={form.stock} onChange={e => set('stock', e.target.value)}>
                  <option value="available">재고 있음</option>
                  <option value="low">재고 1~2권</option>
                  <option value="out">품절</option>
                </select>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: 4 }}>
            서가에 도서 등록 완료
          </button>
          <div style={{ height: 20 }} />
        </form>
      </div>
    </div>
  )
}
