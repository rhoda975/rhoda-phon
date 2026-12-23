import { motion } from 'framer-motion'
import ScrambleText from './ScrambleText'

/** Mono index eyebrow + big scramble title + an underline that draws in. */
export default function SectionHeading({ index, label, title, active, id }) {
  return (
    <div className="text-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="eyebrow"
      >
        {index} / {label}
      </motion.p>
      <ScrambleText as="h2" text={title} trigger={active === id} className="section-title mt-3 block" />
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-4 block h-[3px] w-20 origin-center rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
      />
    </div>
  )
}
