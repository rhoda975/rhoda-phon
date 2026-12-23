import { motion } from 'framer-motion'

/** Letters rise out of a mask one after another. Words never break mid-word. `ready` starts the animation. */
export default function SplitText({ text, ready = true, delay = 0, stagger = 0.04, className = '' }) {
  let n = 0
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, w, arr) => (
        <span key={w}>
          <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.14em] align-bottom" aria-hidden="true">
            {word.split('').map((ch) => {
              const i = n++
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '115%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                  transition={{ duration: 0.75, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              )
            })}
          </span>
          {w < arr.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  )
}
