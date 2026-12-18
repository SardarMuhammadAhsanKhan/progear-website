'use client'

import { useEffect, useState } from 'react'

export default function CombatCursor() {
  const [position, setPosition] = useState({ x: -40, y: -40 })

  useEffect(() => {
    const move = (event: PointerEvent) => setPosition({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <span
      aria-hidden="true"
      className="combat-cursor"
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
    >
      <span className="combat-cursor__emoji" aria-hidden="true">🥊</span>
    </span>
  )
}
