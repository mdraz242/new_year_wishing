import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, RotateCcw, Sparkles } from 'lucide-react'
import FlowerBouquet from './FlowerBouquet'

const FLIRTY_TAGLINES = [
  'New year, same wish... somehow, you still manage to make my world a little more beautiful. 🌸',
  '2027 is lucky already... it gets to have you in it. 😉',
  'Some people make resolutions for the new year. I just hope I get more reasons to make you smile. ❤️',
  'Warning: You might accidentally become my favourite notification again this year. 😌',
]

function fireRomanticConfetti() {
  const colors = ['#F8C8DC', '#EFA3B8', '#DCD0FF', '#B83260', '#FFF8F0']
  confetti({
    particleCount: 55,
    spread: 72,
    origin: { y: 0.58 },
    colors,
  })

  window.setTimeout(() => {
    confetti({
      particleCount: 30,
      angle: 60,
      spread: 55,
      origin: { x: 0.15, y: 0.65 },
      colors,
    })
    confetti({
      particleCount: 30,
      angle: 120,
      spread: 55,
      origin: { x: 0.85, y: 0.65 },
      colors,
    })
  }, 260)
}

export default function SpecialSurprise({ onReplay }) {
  const [stage, setStage] = useState('envelope') // 'envelope' | 'opening' | 'revealed'
  const [taglineIndex, setTaglineIndex] = useState(0)

  // Smooth automatic envelope reveal sequence
  useEffect(() => {
    if (stage !== 'envelope') return
    const openTimer = window.setTimeout(() => {
      setStage('opening')
    }, 900)
    return () => window.clearTimeout(openTimer)
  }, [stage])

  useEffect(() => {
    if (stage !== 'opening') return
    const revealTimer = window.setTimeout(() => {
      setStage('revealed')
      fireRomanticConfetti()
    }, 1050)
    return () => window.clearTimeout(revealTimer)
  }, [stage])

  // Rotate flirty taglines smoothly once revealed
  useEffect(() => {
    if (stage !== 'revealed') return
    const interval = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % FLIRTY_TAGLINES.length)
    }, 5200)
    return () => window.clearInterval(interval)
  }, [stage])

  const handleLocalReplay = () => {
    setTaglineIndex(0)
    setStage('envelope')
  }

  return (
    <motion.div
      key="special-surprise"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65 }}
      className="relative z-10 flex w-full max-w-xl flex-col items-center px-4 py-6"
    >
      <AnimatePresence mode="wait">
        {stage !== 'revealed' ? (
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.08, y: -16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <p className="mb-6 font-display italic text-xl sm:text-2xl text-[#B83260]">
              A special letter just for you...
            </p>

            {/* Animated Envelope */}
            <button
              type="button"
              onClick={() => setStage('opening')}
              aria-label="Open your New Year letter"
              className="animate-gentle-float relative h-44 w-64 sm:h-48 sm:w-72 cursor-pointer focus:outline-none"
            >
              {/* Envelope shadow */}
              <div className="absolute -bottom-4 left-1/2 h-6 w-4/5 -translate-x-1/2 rounded-full bg-[#B83260]/20 blur-md" />

              {/* Envelope back */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F8C8DC] to-[#EFA3B8] shadow-xl" />

              {/* Letter peeking out when opening */}
              <motion.div
                initial={{ y: 12, opacity: 0.8 }}
                animate={
                  stage === 'opening'
                    ? { y: -56, opacity: 1, scale: 1.03 }
                    : { y: 10, opacity: 0.9 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-4 top-3 h-32 rounded-xl bg-[#FFF8F0] p-4 shadow-md flex flex-col items-center justify-center"
              >
                <Sparkles className="h-5 w-5 text-[#B83260] mb-1" />
                <span className="font-script text-xl text-[#B83260]">
                  Happy New Year ❤️
                </span>
              </motion.div>

              {/* Envelope front pocket */}
              <div
                className="absolute inset-0 rounded-2xl overflow-hidden"
                style={{
                  clipPath: 'polygon(0 38%, 50% 72%, 100% 38%, 100% 100%, 0 100%)',
                  background: 'linear-gradient(180deg, #F8C8DC 0%, #EFA3B8 100%)',
                }}
              />

              {/* Top Flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={stage === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'top center',
                  clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                  background: 'linear-gradient(180deg, #FFF0F5 0%, #F8C8DC 100%)',
                }}
                className="absolute inset-0 rounded-t-2xl shadow-sm"
              />

              {/* Wax Heart Seal */}
              <motion.div
                animate={
                  stage === 'opening'
                    ? { scale: 0, opacity: 0 }
                    : { scale: [1, 1.08, 1], opacity: 1 }
                }
                transition={{ duration: 0.45 }}
                className="absolute left-1/2 top-[48%] z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#B83260] shadow-md ring-4 ring-[#FFF8F0]/70"
              >
                <Heart className="h-5 w-5 fill-[#FFF8F0] text-[#FFF8F0]" />
              </motion.div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="revealed-stage"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-dreamy w-full rounded-[32px] px-5 py-7 sm:px-9 sm:py-10 text-center"
          >
            {/* Animated Flower Bouquet */}
            <FlowerBouquet />

            {/* Main Greeting */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
              className="mt-3 font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight text-[#B83260] leading-tight"
            >
              Happy New Year, Vansi! ❤️
            </motion.h1>

            {/* Rotating Flirty Taglines */}
            <div className="mt-5 min-h-[5.5rem] sm:min-h-[4.5rem] flex items-center justify-center px-2">
              <AnimatePresence mode="wait">
                <motion.p
                  key={taglineIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="font-display italic text-lg sm:text-[1.3rem] font-medium text-[#5B253B] leading-relaxed"
                >
                  {FLIRTY_TAGLINES[taglineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Subtle tagline dots (clickable to cycle) */}
            <div className="mt-2 flex items-center justify-center gap-2">
              {FLIRTY_TAGLINES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setTaglineIndex(idx)}
                  aria-label={`Show note ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === taglineIndex
                      ? 'w-6 bg-[#B83260]'
                      : 'w-2 bg-[#EFA3B8]/60 hover:bg-[#B83260]/60'
                  }`}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#EFA3B8] to-transparent" />

            {/* Final Message */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.65 }}
              className="space-y-3 text-sm sm:text-base text-[#5E2E42] leading-relaxed"
            >
              <p>
                May your 2027 be filled with happiness, beautiful surprises,
                endless smiles, and everything your heart secretly wishes for.
              </p>
              <p className="font-medium text-[#B83260]">
                And maybe... a little extra attention from me. 😉❤️
              </p>
            </motion.div>

            {/* Closing Signature */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.65 }}
              className="mt-6 font-display italic text-xl sm:text-2xl font-semibold text-[#B83260]"
            >
              Stay beautiful, Vansi. Happy New Year! 🌷
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <motion.button
                type="button"
                onClick={handleLocalReplay}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B83260] to-[#D44D7A] px-6 py-2.5 text-sm font-medium text-[#FFF8F0] shadow-md shadow-[#B83260]/25 transition-all hover:shadow-lg cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Replay Surprise
              </motion.button>

              <motion.button
                type="button"
                onClick={onReplay}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#B83260]/25 bg-white/75 px-5 py-2.5 text-sm font-medium text-[#B83260] transition-all hover:bg-white cursor-pointer"
              >
                Back to Start
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
