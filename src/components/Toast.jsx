import { useState, useEffect } from 'react'

let toastFn = null

export function ToastContainer() {
  const [msg, setMsg] = useState(null)

  useEffect(() => {
    toastFn = (text) => {
      setMsg(text)
      setTimeout(() => setMsg(null), 2000)
    }
    return () => { toastFn = null }
  }, [])

  if (!msg) return null
  return <div className="toast">{msg}</div>
}

export const toast = (text) => { if (toastFn) toastFn(text) }
