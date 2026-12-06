import { useEffect, useRef, useState } from 'react'

export function useReveal(threshold = 0.3) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      {
        threshold,
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}