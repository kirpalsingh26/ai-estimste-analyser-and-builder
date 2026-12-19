import React, { useEffect, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'

// Standard spring settings for professional micro-interactions
const transitionFast = { type: 'spring' as const, stiffness: 380, damping: 30 }
const transitionMedium = { type: 'tween' as const, ease: 'easeOut' as const, duration: 0.35 }
const transitionSlow = { type: 'tween' as const, ease: 'easeInOut' as const, duration: 0.5 }

interface TransitionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

// FadeIn component
export const FadeIn: React.FC<TransitionProps> = ({ children, className = '', delay = 0, duration = 0.3 }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// SlideUp component
export const SlideUp: React.FC<TransitionProps & { yOffset?: number }> = ({ children, className = '', delay = 0, duration = 0.4, yOffset = 24 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }} // Custom premium easeOutExpo
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ScaleIn component
export const ScaleIn: React.FC<TransitionProps & { scaleOffset?: number }> = ({ children, className = '', delay = 0, duration = 0.35, scaleOffset = 0.95 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: scaleOffset }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration, delay, ease: [0.34, 1.56, 0.64, 1] }} // Snappy elastic feel
      className={className}
    >
      {children}
    </motion.div>
  )
}

// StaggerContainer and StaggerItem for children stagger lists
export const StaggerContainer: React.FC<TransitionProps & { staggerDelay?: number }> = ({ children, className = '', delay = 0 }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </motion.div>
  )
}

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 350, damping: 26 } },
  }

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  )
}

// AnimatedNumber for counting statistics
export const AnimatedNumber: React.FC<{
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  formatter?: (v: number) => string
}> = ({ value, prefix = '', suffix = '', duration = 1.2, formatter }) => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const node = ref.current
    
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1], // Expo easeOut
      onUpdate(latest) {
        if (formatter) {
          node.textContent = `${prefix}${formatter(latest)}${suffix}`
        } else {
          node.textContent = `${prefix}${Math.round(latest).toLocaleString()}${suffix}`
        }
      },
    })

    return () => controls.stop()
  }, [value, prefix, suffix, duration, formatter])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

// AnimatedProgress bar
export const AnimatedProgress: React.FC<{
  value: number // 0 to 100
  className?: string
  barClassName?: string
  delay?: number
}> = ({ value, className = 'w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden', barClassName = 'h-full bg-indigo-600 rounded-full', delay = 0 }) => {
  return (
    <div className={className}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        className={barClassName}
      />
    </div>
  )
}

// PageTransition component for animating route routes
export const PageTransition: React.FC<TransitionProps> = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// RevealOnScroll component
export const RevealOnScroll: React.FC<TransitionProps & { yOffset?: number }> = ({ children, className = '', delay = 0, duration = 0.5, yOffset = 24 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// HoverCard component
export const HoverCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)' }}
      transition={transitionFast}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// FloatingElement for background graphics
export const FloatingElement: React.FC<TransitionProps & { yRange?: number; speed?: number }> = ({ children, className = '', yRange = 8, speed = 6 }) => {
  return (
    <motion.div
      animate={{
        y: [0, -yRange, 0],
      }}
      transition={{
        duration: speed,
        ease: 'easeInOut',
        repeat: Infinity,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
