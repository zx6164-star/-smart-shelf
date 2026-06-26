import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import AppBar from '../../components/AppBar'
import { ToastContainer, toast } from '../../components/Toast'

const CATEGORIES = ['소설·문학', '자기계발', '경제·경영', '과학·기술', '어린이·청소년', '역사·사회', '예술·문화', '외국어', '기타']

export default function AdminAddShelf() {
  const navigate = useNavigate()
  const { addShelf, shelves, adminUser } = useStore()

  if (!adminUser) { navigate('/admin', { replace: true }); return null }

  const [form, setForm] = useState({
    id: '', floor: '1층', zone: 'A구역', name: '', category: '소설·문학', description: '',
  })
  const [errors, setErrors] = useState({})

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.id.trim())   e.id = '서가 번호를 입력하세요'
    if (!form.name.trim()) e.name = '서가 이름을 입력하세요'
    if (shelves.find(s => s.id === form.id.trim())) e.id = '이미 사용 중인 서가 번호입니다'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    addShelf({ ...form, id: form.id.trim(), storeId: 'gangnam' })
    toast('새 서가가 등록되었습니다 ✓')
    navigate('/admin/shelves')
  }

  return (
    <div className="page">
      <ToastContainer />
      <AppBar title="서가 추가" backTo="/admin/shelves" />

      <div className="page-content" style={{ padding: '16px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="section-label">서가 기본 정보</div>

            <div className="field">
              <label>서가 번호 * <span style={{ fontSize: 11, color: 'var(--ink3)', fontWeight: 400 }}>(예: A-12, B-05)</span></label>
              <input
                value={form.id}
                onChange={e => set('id', e.target.value.toUpperCase())}
                placeholder="A-12"
                className={errors.id ? 'error' : ''}
              />
              {errors.id && <span className="error-msg">{errors.id}</span>}
            </div>

            <div className="field">
              <label>서가 이름 *</label>
              <input
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder="소설 코너"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="field">
                <label>층</label>
                <select value={form.floor} onChange={e => set('floor', e.target.value)}>
                  {['1층', '2층', '3층', '4층', '5층', 'B1층'].map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div className="field">
                <label>구역</label>
                <select value={form.zone} onChange={e => set('zone', e.target.value)}>
                  {['A구역', 'B구역', 'C구역', 'D구역', 'E구역'].map(z => <option key={z}>{z}</option>)}
                </select>
              </div>
            </div>

            <div className="field">
              <label>분류 카테고리</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="field">
              <label>서가 설명 (선택)</label>
              <textarea
                value={form.description}
                onChange={e => set('description', e.target.value)}
                rows={2}
                placeholder="이 서가에 대한 간단한 설명"
              />
            </div>
          </div>

          {/* 미리보기 */}
          {form.id && form.name && (
            <div style={{
              background: 'var(--g100)', border: '1.5px solid var(--g200)',
              borderRadius: 10, padding: '14px',
            }}>
              <div className="section-label" style={{ marginBottom: 10 }}>미리보기</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  background: 'var(--g700)', color: '#fff',
                  width: 48, height: 48, borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 800,
                }}>{form.id}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{form.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink3)' }}>
                    강남점 · {form.floor} · {form.zone} · {form.category}
                  </div>
                </div>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary">서가 등록 완료</button>
          <div style={{ height: 20 }} />
        </form>
      </div>
    </div>
  )
}
