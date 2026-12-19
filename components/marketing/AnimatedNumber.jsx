'use client'

import { useEffect, useState } from 'react'

// Counts up from 0 to the number inside `children` over `duration` ms.
// Children should be a string like "24", "₹28.5L", "142", "62%". The
// non-numeric prefix/suffix stays constant; only the digits animate.
// If no numeric portion is found, children render as-is.
export default function AnimatedNumber({ children, duration = 900 }) {
  const raw = String(children ?? '')
  // Capture optional non-digit prefix, a number (digits/commas/dot), and the suffix.
  const match = raw.match(/^(\D*)([\d][\d,.]*)(.*)$/)
  if (!match) return raw
  const prefix = match[1]
  const numericRaw = match[2]
  const suffix = match[3]
  const target = parseFloat(numericRaw.replace(/,/g, ''))
  const decimals = (numericRaw.split('.')[1] || '').length

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    let start = null
    let raf
    const tick = (ts) => {
      if (start === null) start = ts
      const t = Math.min(1, (ts - start) / duration)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setCurrent(target * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])

  const display =
    decimals > 0
      ? current.toFixed(decimals)
      : Math.round(current).toLocaleString('en-IN')

  return `${prefix}${display}${suffix}`
}
