import { useMemo } from 'react'
import { motion } from 'framer-motion'

const PETAL_COLORS = {
  landing: ['#F8C8DC', '#EFA3B8', '#DCD0FF', '#FFF8F0'],
  romantic: ['#EFA3B8', '#F8C8DC', '#B83260', '#FFD6E6', '#FFF8F0'],
  playful: ['#F8C8DC', '#EFA3B8', '#DCD0FF', '#B83260'],
}

function pseudoRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export default function PetalAnimation({ variant = 'landing', density = 'normal' }) {
  const petalCount = density === 'rich' ? 20 : 12
  const sparkleCount = density === 'rich' ? 16 : 10

  const petals = useMemo(() => {
    const palette = PETAL_COLORS[variant] || PETAL_COLORS.landing
    return Array.from({ length: petalCount }, (_, i) => {
      const r1 = pseudoRandom(i + 1)
      const r2 = pseudoRandom(i + 37)
      const r3 = pseudoRandom(i + 73)
      const r4 = pseudoRandom(i + 109)
      return {
        id: `petal-${i}`,
        left: `${(r1 * 96 + 2).toFixed(1)}%`,
        size: 12 + Math.round(r2 * 14),
        duration: 9 + r3 * 8,
        delay: r4 * 7,
        sway: (r1 - 0.5) * 90,
        rotateStart: Math.round(r2 * 360),
        color: palette[i % palette.length],
        opacity: 0.45 + r3 * 0.4,
      }
    })
  }, [petalCount, variant])

  const sparkles = useMemo(() => {
    return Array.from({ length: sparkleCount }, (_, i) => {
      const r1 = pseudoRandom(i + 211)
      const r2 = pseudoRandom(i + 313)
      const r3 = pseudoRandom(i + 419)
      return {
        id: `sparkle-${i}`,
        left: `${(r1 * 92 + 4).toFixed(1)}%`,
        top: `${(r2 * 88 + 6).toFixed(1)}%`,
        size: 4 + Math.round(r3 * 6),
        duration: 2.8 + r1 * 3.2,
        delay: r2 * 3,
      }
    })
  }, [sparkleCount])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Floating flower petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: '-10vh',
            x: 0,
            rotate: petal.rotateStart,
            opacity: 0,
          }}
          animate={{
            y: '112vh',
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            rotate: petal.rotateStart + 260,
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.25,
            willChange: 'transform, opacity',
          }}
        >
          <svg
            viewBox="0 0 24 30"
            fill="none"
            className="h-full w-full drop-shadow-[0_2px_4px_rgba(184,50,96,0.15)]"
          >
            <path
              d="M12 1C17.5 6.5 22 12.8 21.5 19.5C21 25.5 16.5 29 12 29C7.5 29 3 25.5 2.5 19.5C2 12.8 6.5 6.5 12 1Z"
              fill={petal.color}
            />
            <path
              d="M12 4C14.5 9 16 14 15.5 20C15.2 23.5 13.8 26 12 27.5"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}

      {/* Subtle glowing sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          initial={{ opacity: 0.15, scale: 0.6 }}
          animate={{
            opacity: [0.15, 0.9, 0.2],
            scale: [0.7, 1.25, 0.7],
            y: [0, -10, 0],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: sparkle.left,
            top: sparkle.top,
            width: sparkle.size,
            height: sparkle.size,
          }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                variant === 'romantic'
                  ? 'radial-gradient(circle, #FFF8F0 0%, #F8C8DC 55%, transparent 100%)'
                  : 'radial-gradient(circle, #FFFFFF 0%, #DCD0FF 60%, transparent 100%)',
              boxShadow: '0 0 10px rgba(255, 248, 240, 0.85)',
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}
