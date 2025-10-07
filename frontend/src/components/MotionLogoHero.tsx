import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const taglines = [
  "The impartial voice in every dispute.",
  "AI-powered clarity for human conflict.",
  "Where every argument meets reason.",
  "Truth through empathy and logic."
]

// optional: a few matching gradients to cycle through
const gradients = [
  "linear-gradient(90deg, #6366F1, #22C55E, #06B6D4)",
  "linear-gradient(90deg, #4F46E5, #A855F7, #10B981)",
  "linear-gradient(90deg, #0EA5E9, #6366F1, #A78BFA)",
  "linear-gradient(90deg, #22C55E, #14B8A6, #3B82F6)",
]

export function MotionLogoHero(){
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setIndex(i => (i + 1) % taglines.length), 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white py-24 border-b overflow-hidden">
      {/* local CSS for animated gradient text */}
      <style>{`
        @keyframes djGradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .dj-gradient-text {
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: djGradientShift 6s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-5xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <img
  src="/logo.png"
  alt="DisputeJudge"
  className="w-48 h-48 md:w-64 md:h-64 mb-8 drop-shadow-xl transition-transform duration-500 hover:scale-105"
/>


          {/* rotating, gradient-animated tagline */}
          <div className="h-16 md:h-20 relative">
            <AnimatePresence mode="wait">
              <motion.h1
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl font-bold tracking-tight absolute inset-0 flex items-center justify-center"
                style={{
                  backgroundImage: gradients[index % gradients.length],
                }}
              >
                <span className="dj-gradient-text">{taglines[index]}</span>
              </motion.h1>
            </AnimatePresence>
          </div>

          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            DisputeJudge uses advanced AI and emotional intelligence analysis to evaluate
            conversations — giving you a fair, logic-based verdict grounded in empathy and evidence.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#import"
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition"
            >
              Analyze My Chat
            </a>
            <a
              href="#pricing"
              className="px-6 py-3 border border-indigo-600 text-indigo-700 rounded-xl font-medium hover:bg-indigo-50 transition"
            >
              See Plans
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
