import { motion } from 'framer-motion'

function PinkRose({ cx, cy, scale = 1, className = '' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <g className={className}>
        {/* Outer soft blush petals */}
        <ellipse cx="0" cy="-8" rx="18" ry="15" fill="#F8C8DC" />
        <ellipse cx="-12" cy="2" rx="15" ry="14" fill="#F4B4CE" />
        <ellipse cx="12" cy="2" rx="15" ry="14" fill="#F4B4CE" />
        <ellipse cx="0" cy="10" rx="16" ry="13" fill="#EFA3B8" />
        {/* Mid rose petals */}
        <path
          d="M-12 -4 C-14 -16, 14 -16, 12 -4 C13 7, -13 7, -12 -4 Z"
          fill="#E889AA"
        />
        <path
          d="M-9 2 C-11 -9, 11 -9, 9 2 C10 10, -10 10, -9 2 Z"
          fill="#DF7298"
        />
        {/* Inner spiral */}
        <circle cx="0" cy="-1" r="6.5" fill="#C94E79" />
        <path
          d="M-3 -2 C-2 -6, 4 -5, 3 -1 C2 3, -4 2, -2 -2"
          fill="none"
          stroke="#FFF8F0"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

function RedRose({ cx, cy, scale = 1, className = '' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <g className={className}>
        {/* Outer deep rose petals */}
        <ellipse cx="0" cy="-8" rx="18" ry="15" fill="#D44A77" />
        <ellipse cx="-12" cy="2" rx="15" ry="14" fill="#C43B68" />
        <ellipse cx="12" cy="2" rx="15" ry="14" fill="#C43B68" />
        <ellipse cx="0" cy="10" rx="16" ry="13" fill="#B83260" />
        {/* Mid petals */}
        <path
          d="M-11 -4 C-13 -15, 13 -15, 11 -4 C12 7, -12 7, -11 -4 Z"
          fill="#A12550"
        />
        <path
          d="M-8 1 C-10 -8, 10 -8, 8 1 C9 9, -9 9, -8 1 Z"
          fill="#8A1C43"
        />
        {/* Inner velvety spiral */}
        <circle cx="0" cy="-1" r="5.8" fill="#6F1233" />
        <path
          d="M-2.8 -2 C-1.5 -5.5, 4 -4.5, 2.8 -1 C1.8 2.5, -3.2 2, -1.8 -1.5"
          fill="none"
          stroke="#F8C8DC"
          strokeOpacity="0.6"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

function WhiteTulip({ cx, cy, rotate = 0, scale = 1, className = '' }) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotate}) scale(${scale})`}>
      <g className={className}>
        {/* Back center petal */}
        <path
          d="M0 -24 C-11 -16, -12 4, 0 10 C12 4, 11 -16, 0 -24 Z"
          fill="#F2E4EC"
        />
        {/* Left cupped petal */}
        <path
          d="M-13 -16 C-16 -2, -10 10, 0 11 C-2 0, -4 -10, -13 -16 Z"
          fill="#FFF8F0"
        />
        {/* Right cupped petal */}
        <path
          d="M13 -16 C16 -2, 10 10, 0 11 C2 0, 4 -10, 13 -16 Z"
          fill="#FFFFFF"
        />
        {/* Soft highlight */}
        <path
          d="M0 -20 C-5 -12, -5 2, 0 9 C5 2, 5 -12, 0 -20 Z"
          fill="#FFFDF9"
          opacity="0.9"
        />
      </g>
    </g>
  )
}

export default function FlowerBouquet() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.78, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[260px] sm:max-w-[300px] items-center justify-center"
    >
      {/* Soft radial glow behind the bouquet */}
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute inset-4 rounded-full bg-radial from-[#FFF8F0]/80 via-[#F8C8DC]/45 to-transparent blur-2xl"
      />

      {/* Floating glowing particles around bouquet */}
      {[
        { left: '12%', top: '20%', delay: 0 },
        { left: '84%', top: '18%', delay: 0.7 },
        { left: '18%', top: '58%', delay: 1.3 },
        { left: '86%', top: '52%', delay: 0.4 },
        { left: '50%', top: '6%', delay: 1.0 },
      ].map((dot, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          animate={{
            opacity: [0.25, 1, 0.25],
            scale: [0.8, 1.35, 0.8],
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2.6 + idx * 0.3,
            delay: dot.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: dot.left, top: dot.top }}
          className="pointer-events-none absolute h-2 w-2 rounded-full bg-[#FFF8F0] shadow-[0_0_10px_#F8C8DC]"
        />
      ))}

      <svg
        viewBox="0 0 280 270"
        className="relative z-10 h-auto w-full drop-shadow-[0_14px_26px_rgba(184,50,96,0.22)]"
        role="img"
        aria-label="A romantic bouquet of pink roses, red roses, and white tulips"
      >
        <defs>
          <linearGradient id="wrapFront" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8F0" />
            <stop offset="55%" stopColor="#F8C8DC" />
            <stop offset="100%" stopColor="#EFA3B8" />
          </linearGradient>
          <linearGradient id="wrapBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DCD0FF" />
            <stop offset="100%" stopColor="#EFA3B8" />
          </linearGradient>
        </defs>

        {/* Back wrapping paper */}
        <path
          d="M72 128 L140 86 L208 128 L166 244 L114 244 Z"
          fill="url(#wrapBack)"
          opacity="0.92"
        />

        {/* Foliage leaves & stems */}
        <g stroke="#5D8C6B" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M140 210 Q135 160 140 100" />
          <path d="M138 210 Q112 162 96 112" />
          <path d="M142 210 Q168 162 184 112" />
          <path d="M136 205 Q92 165 68 134" />
          <path d="M144 205 Q188 165 212 134" />
        </g>

        {/* Eucalyptus / sage leaves */}
        <g className="animate-flower-sway-alt">
          <ellipse cx="74" cy="126" rx="18" ry="8" transform="rotate(-38 74 126)" fill="#6FA17E" />
          <ellipse cx="206" cy="126" rx="18" ry="8" transform="rotate(38 206 126)" fill="#6FA17E" />
          <ellipse cx="96" cy="96" rx="15" ry="7" transform="rotate(-24 96 96)" fill="#7EB28D" />
          <ellipse cx="184" cy="96" rx="15" ry="7" transform="rotate(24 184 96)" fill="#7EB28D" />
          <ellipse cx="140" cy="76" rx="14" ry="7" transform="rotate(-5 140 76)" fill="#7EB28D" />
        </g>

        {/* Baby's breath delicate white blossoms */}
        <g fill="#FFF8F0" opacity="0.92">
          <circle cx="82" cy="108" r="3.2" />
          <circle cx="90" cy="116" r="2.5" />
          <circle cx="198" cy="108" r="3.2" />
          <circle cx="190" cy="116" r="2.5" />
          <circle cx="118" cy="72" r="2.8" />
          <circle cx="162" cy="72" r="2.8" />
          <circle cx="140" cy="60" r="3.2" />
        </g>

        {/* White Tulips (top & side accents) */}
        <WhiteTulip
          cx={92}
          cy={94}
          rotate={-18}
          scale={1.05}
          className="animate-flower-sway"
        />
        <WhiteTulip
          cx={188}
          cy={94}
          rotate={18}
          scale={1.05}
          className="animate-flower-sway-alt"
        />
        <WhiteTulip
          cx={140}
          cy={76}
          rotate={0}
          scale={1.12}
          className="animate-flower-sway"
        />

        {/* Pink & Red Roses */}
        <PinkRose
          cx={78}
          cy={132}
          scale={0.95}
          className="animate-flower-sway-alt"
        />
        <PinkRose
          cx={202}
          cy={132}
          scale={0.95}
          className="animate-flower-sway"
        />
        <RedRose
          cx={112}
          cy={118}
          scale={1.1}
          className="animate-flower-sway"
        />
        <RedRose
          cx={168}
          cy={118}
          scale={1.1}
          className="animate-flower-sway-alt"
        />
        {/* Center hero Pink Rose & Red Rose */}
        <PinkRose
          cx={140}
          cy={106}
          scale={1.18}
          className="animate-flower-sway"
        />
        <RedRose
          cx={140}
          cy={136}
          scale={1.05}
          className="animate-flower-sway-alt"
        />

        {/* Front cone wrapping paper */}
        <path
          d="M74 140 Q140 166 206 140 L166 248 Q140 256 114 248 Z"
          fill="url(#wrapFront)"
        />
        <path
          d="M74 140 Q140 166 206 140"
          fill="none"
          stroke="#FFF8F0"
          strokeWidth="2"
          opacity="0.85"
        />

        {/* Satin Ribbon & Bow */}
        <path
          d="M118 202 Q140 212 162 202 L159 214 Q140 222 121 214 Z"
          fill="#B83260"
        />
        {/* Bow loops */}
        <path
          d="M140 208 C122 195, 108 208, 124 218 C132 220, 138 213, 140 208 Z"
          fill="#D44A77"
        />
        <path
          d="M140 208 C158 195, 172 208, 156 218 C148 220, 142 213, 140 208 Z"
          fill="#D44A77"
        />
        {/* Bow tails */}
        <path
          d="M137 212 L123 242 L132 238 L140 214 Z"
          fill="#B83260"
        />
        <path
          d="M143 212 L157 242 L148 238 L140 214 Z"
          fill="#B83260"
        />
        <circle cx="140" cy="209" r="5" fill="#991F48" />
      </svg>
    </motion.div>
  )
}
