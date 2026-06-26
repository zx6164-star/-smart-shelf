export default function StockBadge({ stock, stockQty, statusLabel }) {
  if (statusLabel === '절판') return <span className="badge badge-off">절판</span>
  if (statusLabel === '품절') return <span className="badge badge-off">품절</span>
  if (stockQty !== undefined && stockQty !== null) {
    if (stockQty === 0) return <span className="badge badge-off">재고없음</span>
    if (stockQty <= 2)  return <span className="badge badge-warn">재고 {stockQty}권</span>
    return <span className="badge badge-ok">재고 {stockQty}권</span>
  }
  if (stock === 'out') return <span className="badge badge-off">품절</span>
  if (stock === 'low') return <span className="badge badge-warn">재고 소량</span>
  return <span className="badge badge-ok">재고 있음</span>
}
