import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

export default function AdminLogin() {
  const navigate = useNavigate()
  const { login, adminUser } = useStore()

  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // 이미 로그인 상태면 대시보드로
  if (adminUser) { navigate('/admin/shelves', { replace: true }); return null }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!id || !pw) { setError('아이디와 비밀번호를 입력하세요'); return }
    setLoading(true)
    // 실제 API 호출 자리 — 목 딜레이
    setTimeout(() => {
      const ok = login(id, pw)
      if (ok) {
        navigate('/admin/shelves', { replace: true })
      } else {
        setError('아이디 또는 비밀번호가 올바르지 않습니다')
        setLoading(false)
      }
    }, 600)
  }

  return (
    <div className="page" style={{
      background: 'var(--g900)',
      justifyContent: 'center', alignItems: 'center',
      padding: '0 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 340 }}>
        {/* 로고 */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{
            width: 60, height: 60, background: 'var(--g700)',
            borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 900, color: '#fff',
            margin: '0 auto 14px',
          }}>교보</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>스마트 서가 관리자</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,.4)', marginTop: 4 }}>
            Smart Shelf Admin Console
          </div>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="field">
            <label style={{ color: 'rgba(255,255,255,.55)' }}>아이디</label>
            <input
              type="text"
              placeholder="관리자 아이디"
              value={id}
              onChange={e => setId(e.target.value)}
              autoComplete="username"
              style={{
                background: 'rgba(255,255,255,.08)',
                borderColor: 'rgba(255,255,255,.15)',
                color: '#fff',
              }}
            />
          </div>
          <div className="field">
            <label style={{ color: 'rgba(255,255,255,.55)' }}>비밀번호</label>
            <input
              type="password"
              placeholder="비밀번호"
              value={pw}
              onChange={e => setPw(e.target.value)}
              autoComplete="current-password"
              style={{
                background: 'rgba(255,255,255,.08)',
                borderColor: 'rgba(255,255,255,.15)',
                color: '#fff',
              }}
            />
          </div>

          {error && (
            <div style={{
              background: 'rgba(192,57,43,.2)', border: '1px solid rgba(192,57,43,.4)',
              color: '#ff8a80', borderRadius: 8, padding: '10px 14px', fontSize: 13,
            }}>{error}</div>
          )}

          <button
            type="submit"
            className="btn btn-green"
            disabled={loading}
            style={{ marginTop: 4, opacity: loading ? .7 : 1 }}
          >
            {loading ? '로그인 중…' : '로그인'}
          </button>
        </form>

        {/* 힌트 */}
        <div style={{
          marginTop: 20, background: 'rgba(255,255,255,.06)',
          borderRadius: 8, padding: '12px 14px',
          fontSize: 12, color: 'rgba(255,255,255,.4)', lineHeight: 1.6,
        }}>
          🔐 테스트 계정<br />
          아이디: <strong style={{ color: 'rgba(255,255,255,.7)' }}>admin</strong> &nbsp;
          비밀번호: <strong style={{ color: 'rgba(255,255,255,.7)' }}>1234</strong>
        </div>

        <button
          style={{ width: '100%', color: 'rgba(255,255,255,.3)', marginTop: 20, fontSize: 12 }}
          onClick={() => navigate('/')}
        >← 홈으로</button>
      </div>
    </div>
  )
}
