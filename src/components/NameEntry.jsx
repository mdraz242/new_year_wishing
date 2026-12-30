import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function NameEntry({ onSubmitName }) {
  const [name, setName] = useState('')
  const [errorHint, setErrorHint] = useState('')
  const [shakeKey, setShakeKey] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setErrorHint('Psst... type your name first ✨')
      setShakeKey((k) => k + 1)
      return
    }
    setErrorHint('')
    onSubmitName(name)
  }

  return (
    <motion.div
      key="name-entry"
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-md px-4"
    >
      <motion.div
        key={shakeKey}
        animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : {}}
        transition={{ duration: 0.38 }}
        className="glass-card rounded-[28px] p-7 sm:p-9 text-center"
      >
        {/* Top decorative badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F8C8DC] via-[#EFA3B8] to-[#DCD0FF] shadow-md shadow-[#EFA3B8]/30"
        >
          <Sparkles className="h-7 w-7 text-[#B83260]" strokeWidth={1.8} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.5 }}
          className="font-display text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[#4A2334] leading-tight"
        >
          A Little New Year Surprise ✨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.5 }}
          className="mt-3 text-sm sm:text-base text-[#7A4B5E] font-normal leading-relaxed"
        >
          Before we begin, tell me who&apos;s visiting...
        </motion.p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div className="relative">
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errorHint) setErrorHint('')
              }}
              placeholder="Enter your beautiful name..."
              autoComplete="off"
              autoCapitalize="words"
              aria-label="Your name"
              className="w-full rounded-2xl border border-[#EFA3B8]/50 bg-[#FFF8F0]/85 px-5 py-3.5 text-center text-base text-[#4A2334] placeholder-[#B6899B] shadow-inner outline-none transition-all duration-300 focus:border-[#B83260] focus:bg-white focus:ring-4 focus:ring-[#F8C8DC]/50"
            />
          </div>

          {errorHint && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-medium text-[#B83260]"
            >
              {errorHint}
            </motion.p>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#B83260] via-[#D44D7A] to-[#B83260] px-6 py-3.5 text-sm sm:text-base font-medium text-[#FFF8F0] shadow-lg shadow-[#B83260]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#B83260]/35 cursor-pointer"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Unlock Your Surprise 💌
            </span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  )
}
