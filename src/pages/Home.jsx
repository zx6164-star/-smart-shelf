import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { QRCodeSVG } from 'qrcode.react'
import { STORE } from '../data/mock'
import { ToastContainer } from '../components/Toast'

export default function Home() {
  const navigate = useNavigate()
  const { shelves, resetData } = useStore()
  const origin = window.location.origin

  return (
    <div className="page" style={{ background: '#F4F3EF' }}>
      <ToastContainer />

      {/* 헤더 */}
      <div style={{ background: 'var(--g700)', padding: '24px 20px 20px', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <div style={{
            width: 44, height: 44, background: '#fff',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 900, color: 'var(--g700)',
          }}>교보</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>스마트 서가</div>
            <div style={{ fontSize: 12, color: 'var(--g200)' }}>QR 도서 안내 서비스 — 프로토타입</div>
          </div>
        </div>
        <div style={{
          background: 'rgba(255,255,255,.1)', borderRadius: 8,
          padding: '10px 14px', fontSize: 13, color: 'rgba(255,255,255,.7)',
          lineHeight: 1.5,
        }}>
          💡 아래 QR을 스캔하거나 버튼을 눌러 각 모드를 체험하세요
        </div>
      </div>

      <div style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* QR 코드 섹션 */}
        <div className="card" style={{ padding: 20 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            📷 서가별 QR 코드 (스캔 테스트)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {shelves.map(shelf => (
              <div key={shelf.id} style={{
                display: 'flex', gap: 14, alignItems: 'center',
                paddingBottom: 14, borderBottom: '1px solid var(--rule)',
              }}>
                <div style={{
                  background: '#fff', border: '1px solid var(--rule)',
                  borderRadius: 8, padding: 6, flexShrink: 0,
                }}>
                  <QRCodeSVG
                    value={`${origin}/shelf/${shelf.id}`}
                    size={80}
                    fgColor="#1A4731"
                    level="M"
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>{shelf.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>
                    {STORE.name} · {shelf.floor} · 서가 {shelf.id}
                  </div>
                  <button
                    className="btn btn-green btn-xs"
                    style={{ marginTop: 8 }}
                    onClick={() => navigate(`/shelf/${shelf.id}`)}
                  >
                    고객 화면 열기 →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 관리자 모드 */}
        <div className="card" style={{ padding: 20 }}>
          <div className="section-label" style={{ marginBottom: 14 }}>🔧 관리자 모드</div>
          <p style={{ fontSize: 14, color: 'var(--ink3)', marginBottom: 14, lineHeight: 1.6 }}>
            서가 생성, 도서 등록, QR 관리를 테스트하세요
          </p>
          <div style={{ background: 'var(--g100)', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: 'var(--g700)', marginBottom: 14 }}>
            🔐 테스트 계정: <strong>admin</strong> / <strong>1234</strong>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/admin')}>
            관리자 로그인 →
          </button>
        </div>

        {/* 데이터 초기화 */}
        <button
          className="btn btn-danger btn-sm"
          onClick={() => { resetData(); window.location.reload() }}
        >
          🔄 테스트 데이터 초기화
        </button>

        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink3)', paddingBottom: 8 }}>
          교보문고 스마트 서가 v1.0-prototype · 잠실점 실제 데이터 511권
        </p>
      </div>
    </div>
  )
}
