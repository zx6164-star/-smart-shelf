# 교보문고 스마트 서가 QR 서비스 — 프로토타입

## 실행 방법

```bash
# 1. 의존성 설치
cd smart-shelf
npm install

# 2. 개발 서버 시작
npm run dev

# 3. 브라우저에서 열기
# http://localhost:3000
```

## 테스트 계정

| 구분 | 값 |
|------|----|
| 관리자 아이디 | `admin` |
| 비밀번호 | `1234` |

## 화면 구조

```
/                          홈 (QR 코드 + 진입점)
/shelf/:shelfId            고객 — 서가 도서 목록
/shelf/:shelfId/book/:id   고객 — 도서 상세
/admin                     관리자 로그인
/admin/shelves             관리자 — 서가 목록
/admin/shelves/new         관리자 — 서가 추가
/admin/shelves/:id         관리자 — 서가별 도서 관리
/admin/shelves/:id/add     관리자 — 도서 등록
```

## 테스트 데이터

- **매장**: 교보문고 강남점
- **기본 서가**: A-12 (소설 코너, 3층), B-05 (자기계발, 2층), C-03 (경제·경영, 4층)
- **기본 도서**: 불편한 편의점, 데미안, 아몬드

### ISBN 조회 가능 목록 (도서 등록 화면)

| ISBN | 도서명 |
|------|--------|
| 9791164054367 | 불편한 편의점 |
| 9788937460449 | 데미안 |
| 9788936434588 | 아몬드 |
| 9791162540640 | 채식주의자 |
| 9788934963394 | 82년생 김지영 |

## 데이터 저장

LocalStorage 기반 — 새로고침 후에도 유지됩니다.  
홈 화면 하단 "테스트 데이터 초기화" 버튼으로 초기 상태로 복원 가능합니다.

## 프로젝트 구조

```
src/
├── context/StoreContext.jsx   전역 상태 (서가·도서·인증)
├── data/mock.js               초기 목 데이터
├── components/
│   ├── AppBar.jsx
│   ├── StockBadge.jsx
│   └── Toast.jsx
├── pages/
│   ├── Home.jsx               QR 허브
│   ├── customer/
│   │   ├── ShelfPage.jsx      서가 랜딩 + 도서 목록
│   │   └── BookDetail.jsx     도서 상세
│   └── admin/
│       ├── AdminLogin.jsx
│       ├── AdminShelves.jsx   대시보드
│       ├── AdminShelfDetail.jsx
│       ├── AdminAddBook.jsx
│       └── AdminAddShelf.jsx
└── styles/app.css
```
