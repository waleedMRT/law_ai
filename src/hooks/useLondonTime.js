import { useEffect, useState } from 'react'

// Returns a live "HH:MM" string in Europe/London time, updating every second
// (re-derived each tick so it stays correct across BST/GMT transitions).
export default function useLondonTime() {
  const [time, setTime] = useState(() => getLondonTime())

  useEffect(() => {
    const id = setInterval(() => setTime(getLondonTime()), 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

function getLondonTime() {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  return formatter.format(new Date())
}
