import { useEffect, useRef, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01'

/**
 * Text-scramble effect. Scrambles on mount, whenever `trigger` changes,
 * and on hover. Use for section titles.
 */
export default function ScrambleText({ text, trigger, className = '', as: Tag = 'span' }) {
  const [out, setOut] = useState(text)
  const raf = useRef(0)

  const run = () => {
    cancelAnimationFrame(raf.current)
    const total = 28
    let frame = 0
    const tick = () => {
      frame++
      const reveal = Math.floor((frame / total) * text.length)
      setOut(
        text
          .split('')
          .map((ch, i) =>
            ch === ' ' ? ' ' : i < reveal ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      )
      if (frame < total) raf.current = requestAnimationFrame(tick)
      else setOut(text)
    }
    tick()
  }

  useEffect(() => {
    run()
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, trigger])

  return (
    <Tag className={className} onMouseEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}
