import { useEffect, useRef, useState } from 'react'

export default function Reveal({
  as = 'div',
  direction = 'up',
  delay = 0,
  stagger = 0,
  children,
  className = '',
  style = {},
  threshold = 0.15,
  ...rest
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true)
      return
    }

    const node = ref.current
    if (!node) return

    // IntersectionObserver with threshold 0.15 — animates once then unobserves
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [threshold])

  const dirClass = `reveal-${direction}`
  const visibleClass = isVisible ? 'is-visible' : ''
  const combinedClass = [dirClass, visibleClass, className].filter(Boolean).join(' ')

  const computedDelay = delay || stagger || 0
  const combinedStyle = computedDelay
    ? { transitionDelay: `${computedDelay}s`, ...style }
    : style

  const Tag = as

  return (
    <Tag
      ref={ref}
      className={combinedClass}
      style={combinedStyle}
      {...rest}
    >
      {children}
    </Tag>
  )
}
