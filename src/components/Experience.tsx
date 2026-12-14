import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion'
import { useRef, useCallback } from 'react'
import { TextRepel } from './TextRepel'

/**
 * Experience Section
 * Work philosophy and technical milestones with dynamic cursor mask reveals.
 */
export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const bgX      = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const textY    = useTransform(scrollYProgress, [0, 1], ['20%', '-20%'])
  const lineScale = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])

  // ── MotionValues for mouse — zero React re-renders on move ──────────────
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)
  const clipPath = useMotionTemplate`circle(150px at ${mouseX}px ${mouseY}px)`

  // Hot path: only runs on mouse move over this section — zero scroll listeners
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }, [mouseX, mouseY])

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-1000)
    mouseY.set(-1000)
  }, [mouseX, mouseY])

  return (
    <section
      id="experience"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-32 px-8 bg-neutral-50 relative overflow-hidden"
    >

      {/* Watermark text — base layer (light) */}
      <motion.div
        style={{ x: bgX }}
        className="absolute top-[10%] left-0 whitespace-nowrap pointer-events-none select-none z-0"
      >
        <span className="text-[12rem] md:text-[22rem] font-display font-black uppercase text-neutral-200 leading-none tracking-tighter">
          EXPERIENCE
        </span>
      </motion.div>

      {/* Watermark text — dark layer revealed by cursor circle */}
      <motion.div
        style={{ x: bgX, clipPath }}
        className="absolute top-[10%] left-0 whitespace-nowrap pointer-events-none select-none z-0"
      >
        <span className="text-[12rem] md:text-[22rem] font-display font-black uppercase text-neutral-900 leading-none tracking-tighter drop-shadow-md">
          EXPERIENCE
        </span>
      </motion.div>

      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

        {/* Left: Title */}
        <div className="lg:w-5/12">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={{ hidden: { opacity: 0, y: 50, rotateX: 45 }, visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 } } }}
            className="origin-bottom"
          >
            <span className="text-xl font-display font-bold text-neutral-500 tracking-[0.2em] uppercase mb-4 block">
              Experience //
            </span>
            <h2 className="text-[3.5rem] md:text-[5.5rem] leading-[0.85] font-display font-black uppercase tracking-tighter text-neutral-900 mb-8 flex flex-col items-start">
              <div className="overflow-hidden pb-2" style={{ perspective: 1000 }}>
                <motion.div variants={{ hidden: { y: "120%", rotateX: -90, opacity: 0 }, visible: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } } }} style={{ transformOrigin: "top center" }}>
                  <TextRepel text="Driven by" radius={120} strength={45} />
                </motion.div>
              </div>
              <div className="overflow-hidden pb-2" style={{ perspective: 1000 }}>
                <motion.div variants={{ hidden: { y: "120%", rotateX: -90, opacity: 0 }, visible: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } } }} style={{ transformOrigin: "top center" }}>
                  <TextRepel text="Curiosity" radius={120} strength={45} />
                </motion.div>
              </div>
              <div className="overflow-hidden pb-2" style={{ perspective: 1000 }}>
                <motion.div variants={{ hidden: { y: "120%", rotateX: -90, opacity: 0 }, visible: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } } }} style={{ transformOrigin: "top center" }}>
                  <TextRepel text="& Code."   radius={120} strength={45} />
                </motion.div>
              </div>
            </h2>
            <motion.div
              style={{ scaleX: lineScale }}
              className="w-32 h-2 bg-neutral-900 origin-left"
            />
          </motion.div>
        </div>

        {/* Right: Manifesto */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:w-7/12"
        >
          <div className="relative bg-white/50 backdrop-blur-md border border-neutral-200/50 p-8 md:p-12 rounded-[2rem] shadow-xl">
            <span className="absolute -top-12 -left-4 md:-left-8 text-[10rem] font-display font-black text-neutral-200 leading-none h-10 select-none z-0">"</span>

            <p className="text-xl md:text-2xl text-neutral-900 font-medium leading-relaxed relative z-10 mb-6">
              I am a final-year <strong className="text-black border-b border-black pb-1">BCA student at A S Patil College of Commerce</strong>, concentrating my energy directly on system architecture and responsive web engineering.
            </p>
            <p className="text-base md:text-lg text-neutral-600 leading-relaxed mb-6 relative z-10">
              I specialize in designing robust database schemas and security rules in Firebase & MongoDB, pairing foundational web technologies with Google Antigravity to build scalable React, TypeScript, and Three.js applications.
            </p>
            
            {/* Timeline / Highlights */}
            <div className="space-y-4 mb-8 relative z-10 text-sm md:text-base">
              <div className="flex items-start gap-3">
                <span className="text-emerald-600 font-black text-lg">🥇</span>
                <div>
                  <strong className="text-neutral-900 font-bold">1st Prize Winner — INVICTUS 2026-27 (Reverse Engineering)</strong>
                  <p className="text-neutral-500 text-xs md:text-sm">Reverse-engineered and built Splitly (Web + Android APK) at BLDEA CET Dept. of CSE National Tech Fest (Dec 2026) with live Firebase RTDB sync and UPI QR settlements.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-slate-400 font-black text-lg">🥈</span>
                <div>
                  <strong className="text-neutral-900 font-bold">2nd Place (Runner-Up) — IEEE GAMEATHON</strong>
                  <p className="text-neutral-500 text-xs md:text-sm">Engineered an interactive game prototype using AI at IEEE BLDEACET Student Branch (Sep 2026); awarded for exceptional creativity, mechanics design, and technical execution.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-amber-500 font-black text-lg">🏆</span>
                <div>
                  <strong className="text-neutral-900 font-bold">4th Place (out of 69 Teams) — IEEE AI Arena 2.0</strong>
                  <p className="text-neutral-500 text-xs md:text-sm">Built and shipped an AI educational web app under hackathon constraints; judged in the top 6% on architecture and UX (Mar 2026).</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-cyan-600 font-black text-lg">📜</span>
                <div>
                  <strong className="text-neutral-900 font-bold">Microsoft Certified: Azure AI Apps & Agents Developer Associate</strong>
                  <p className="text-neutral-500 text-xs md:text-sm">Credential ID: BDA7BFE0C929AE66 · Microsoft (Sep 2026)</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 border-t border-neutral-200 pt-8 relative z-10">
              <div>
                <span className="block text-4xl md:text-5xl font-display font-black text-neutral-900 mb-1 flex">
                  <TextRepel text="1st Prize" radius={80} strength={25} />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">INVICTUS 2026-27</span>
              </div>
              <div>
                <span className="block text-4xl md:text-5xl font-display font-black text-neutral-900 mb-1 flex">
                  <TextRepel text="Top 6%" radius={80} strength={25} />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">IEEE AI Arena 2.0</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
