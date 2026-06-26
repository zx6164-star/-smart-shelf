import { useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { QRCodeSVG } from 'qrcode.react'
import { ToastContainer, toast } from '../../components/Toast'

export default function AdminShelves() {
  const navigate = useNavigate()
  const { shelves, books, adminUser, logout, deleteShelf } = useStore()

  if (!adminUser) { navigate('/admin', { replace: true }); return null }

  const handleLogout = () => { logout(); navigate('/admin', { replace: true }) }
  const handleDelete = (shelf) => {
    if (!window.confirm(`"${shelf.name}" 서가를 삭제하면 등록된 도서도 모두 제거됩니다. 계속할까요?`)) return
    deleteShelf(shelf.id)
    toast('서가가 삭제되었습니다')
  }

  const totalBooks = books.length
  const totalScans = 274 // 목 데이터
  const totalAvailable = books.filter(b => b.stock !== 'out').length

  return (
    <div className="page">
      <ToastContainer />

      {/* 헤더 */}
      <div style={{ background: 'var(--g900)', padding: '20px 18px 16px', color: '#fff', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--g200)', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 4 }}>
              관리자 대시보드
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>서가 관리</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', marginTop: 2 }}>
              {adminUser.store} · {adminUser.name}
            </div>
          </div>
          <button
            style={{ color: 'rgba(255,255,255,.4)', fontSize: 12, padding: '6px 0' }}
            onClick={handleLogout}
          >로그아웃</button>
        </div>

        {/* 통계 바 */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
          background: 'rgba(255,255,255,.08)',
          borderRadius: 10, marginTop: 16, overflow: 'hidden',
        }}>
          {[
            { num: shelves.length, label: '서가 수' },
            { num: totalBooks, label: '등록 도서' },
            { num: `${totalScans}회`, label: '오늘 스캔' },
          ].map(({ num, label }, i) => (
            <div key={label} style={{
              textAlign: 'center', padding: '14px 8px',
              borderRight: i < 2 ? '1px solid rgba(255,255,255,.1)' : 'none',
            }}>
              <div style={{ fontSize: 20, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{num}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--g200)', marginTop: 2, letterSpacing: '.05em' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 서가 목록 */}
      <div className="page-content" style={{ padding: '14px 14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="section-label">서가 목록 ({shelves.length})</div>
          <button className="btn btn-green btn-xs" onClick={() => navigate('/admin/shelves/new')}>
            + 서가 추가
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {shelves.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🗂️</div>
              <h3>등록된 서가가 없습니다</h3>
              <button className="btn btn-primary" style={{ width: 'auto', padding: '12px 24px' }} onClick={() => navigate('/admin/shelves/new')}>
                첫 서가 만들기
              </button>
            </div>
          ) : shelves.map(shelf => {
            const shelfBooks = books.filter(b => b.shelfId === shelf.id)
            return (
              <div key={shelf.id} className="card" style={{ padding: '14px 14px' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  {/* QR 썸네일 */}
                  <div style={{
                    background: '#fff', border: '1px solid var(--rule)',
                    borderRadius: 8, padding: 6, flexShrink: 0,
                  }}>
                    <QRCodeSVG
                      value={`${window.location.origin}/shelf/${shelf.id}`}
                      size={56}
                      fgColor="#1A4731"
                      level="L"
                    />
                  </div>

                  {/* 서가 정보 */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                      <span style={{
                        background: 'var(--g100)', color: 'var(--g700)',
                        fontSize: 12, fontWeight: 800, padding: '2px 8px', borderRadius: 4,
                      }}>{shelf.id}</span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{shelf.name}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink3)', marginBottom: 6 }}>
                      {shelf.floor} · {shelf.zone}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--g700)', fontWeight: 600 }}>
                      📚 {shelfBooks.length}권 등록
                    </div>
                  </div>
                </div>

                {/* 액션 버튼 */}
                <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                  <button
                    className="btn btn-primary btn-xs"
                    style={{ flex: 1 }}
                    onClick={() => navigate(`/admin/shelves/${shelf.id}`)}
                  >도서 관리</button>
                  <button
                    className="btn btn-outline btn-xs"
                    style={{ flex: 1 }}
                    onClick={() => navigate(`/admin/shelves/${shelf.id}/add`)}
                  >도서 등록</button>
                  <button
                    className="btn btn-danger btn-xs"
                    onClick={() => handleDelete(shelf)}
                  >삭제</button>
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ height: 20 }} />
      </div>
    </div>
  )
}
