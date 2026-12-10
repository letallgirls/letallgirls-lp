import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/**
 * A card that lifts on hover and grows a thin brand bar on its left edge.
 * Children can react too through the `group` class (for example `group-hover:text-brave-primary`).
 */
export function HoverHighlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`group relative ${className}`}
    >
      <span className="absolute left-0 top-0 bottom-0 w-0.5 origin-center scale-y-0 bg-brave-primary transition-transform duration-300 group-hover:scale-y-100" />
      {children}
    </motion.div>
  )
}
