import { useEffect, useState } from 'react'

const KEY = 'carrio_visitor_count'
const SESSION_KEY = 'carrio_session_counted'

export default function useVisitorCount() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let total = parseInt(localStorage.getItem(KEY) || '4820', 10)
    if (!sessionStorage.getItem(SESSION_KEY)) {
      total += 1
      localStorage.setItem(KEY, String(total))
      sessionStorage.setItem(SESSION_KEY, 'true')
    }
    setCount(total)
  }, [])

  return count
}
