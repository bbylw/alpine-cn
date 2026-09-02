import React from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  /** 位移距离，默认 14px。 */
  y?: number
}

/**
 * 入场揭示。动机：建立纵向阅读层级，让成组内容按序进入而不是一次性铺满。
 * MOTION_INTENSITY 4 - 仅 opacity + transform，且在 prefers-reduced-motion 下完全静态。
 */
export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className, y = 14 }) => {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
