import { useNavigate } from 'react-router-dom'

export default function AppBar({ title, backTo, onBack, action }) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) { onBack(); return }
    if (backTo) { navigate(backTo); return }
    navigate(-1)
  }

  return (
    <div className="app-bar">
      <button className="bar-back" onClick={handleBack}>←</button>
      <span className="bar-title">{title}</span>
      {action && (
        <button className="bar-action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  )
}
