// ── 목 데이터 ─────────────────────────────────────────
// 실제 서비스에서는 API 호출로 교체
import { JAMSIL_SHELF, JAMSIL_BOOKS } from './jamsil'
import { JAMSIL2_SHELF, JAMSIL2_BOOKS } from './jamsil2'

export const STORE = {
  id: 'jamsil',
  name: '잠실점',
  address: '서울 송파구 올림픽로 240',
}

export const INITIAL_SHELVES = [
  JAMSIL_SHELF,
  JAMSIL2_SHELF,
  {
    id: 'B-05',
    storeId: 'jamsil',
    floor: '2층',
    zone: 'B구역',
    name: '자기계발',
    category: '자기계발',
    description: '자기계발·심리·에세이 서가',
  },
  {
    id: 'C-03',
    storeId: 'jamsil',
    floor: '4층',
    zone: 'C구역',
    name: '경제·경영',
    category: '경제·경영',
    description: '경제, 경영, 투자 전문 서가',
  },
]

export const INITIAL_BOOKS = [
  ...JAMSIL_BOOKS,
  ...JAMSIL2_BOOKS,
]
