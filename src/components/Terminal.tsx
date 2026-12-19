import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { TextRepel } from './TextRepel'
import { useSoundEffects } from '../hooks/useSoundEffects'

interface HistoryLine {
  type: 'input' | 'output' | 'error' | 'system' | 'success' | 'info' | 'spacer'
  text: string
}

const BOOT_LINES: HistoryLine[] = [
  { type: 'system', text: '  ██████╗  █████╗      ██╗ ██████╗ ███████╗' },
  { type: 'system', text: '  ██╔══██╗██╔══██╗     ██║██╔═══██╗██╔════╝' },
  { type: 'system', text: '  ██████╔╝███████║     ██║██║   ██║███████╗ ' },
  { type: 'system', text: '  ██╔══██╗██╔══██║██   ██║██║   ██║╚════██║ ' },
  { type: 'system', text: '  ██║  ██║██║  ██║╚█████╔╝╚██████╔╝███████║ ' },
  { type: 'system', text: '  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚════╝  ╚═════╝ ╚══════╝ ' },
  { type: 'spacer', text: '' },
  { type: 'info',   text: '  Rajashekhar OS  v2.0.0  —  AI-Empowered Build' },
  { type: 'system', text: '  © 2026 Rajashekhar. All systems operational.' },
  { type: 'spacer', text: '' },
  { type: 'output', text: '  Type "help" to see all available commands.' },
  { type: 'spacer', text: '' },
]

/**
 * Commands Registry
 * Configures available CLI commands and their formatted output streams.
 */
const COMMANDS: Record<string, () => HistoryLine[]> = {
  help: () => [
    { type: 'info',    text: '┌──────────────────────────────────────────────────┐' },
    { type: 'info',    text: '│              AVAILABLE COMMANDS                  │' },
    { type: 'info',    text: '├──────────────────┬───────────────────────────────┤' },
    { type: 'info',    text: '│  whoami          │  Display profile & bio        │' },
    { type: 'info',    text: '│  skills          │  List technical stack         │' },
    { type: 'info',    text: '│  projects        │  Show all projects             │' },
    { type: 'info',    text: '│  experience      │  Work & education history     │' },
    { type: 'info',    text: '│  contact         │  Get in touch                 │' },
    { type: 'info',    text: '│  resume          │  View resume link             │' },
    { type: 'info',    text: '│  certs           │  Show verified credentials    │' },
    { type: 'info',    text: '│  socials         │  List social & profile links  │' },
    { type: 'info',    text: '│  ai              │  AI-powered philosophy        │' },
    { type: 'info',    text: '│  ls              │  List portfolio sections      │' },
    { type: 'info',    text: '│  date            │  Show current date & time     │' },
    { type: 'info',    text: '│  clear           │  Clear the terminal           │' },
    { type: 'info',    text: '└──────────────────┴───────────────────────────────┘' },
    { type: 'spacer',  text: '' },
  ],

  whoami: () => [
    { type: 'success', text: '  ╔═══════════════════════════════════════════════════════╗' },
    { type: 'success', text: '  ║         RAJASHEKHAR AMARAPPAGOL                       ║' },
    { type: 'success', text: '  ║   Web Developer & System Designer                     ║' },
    { type: 'success', text: '  ╚═══════════════════════════════════════════════════════╝' },
    { type: 'spacer',  text: '' },
    { type: 'output',  text: '  › Role      :  Web Developer & System Designer' },
    { type: 'output',  text: '  › Stack     :  HTML5 · CSS3 · Firebase · MongoDB · AI-Assisted' },
    { type: 'output',  text: '  › Location  :  Vijayapura / Bengaluru, Karnataka' },
    { type: 'output',  text: '  › Status    :  Seeking Web Dev / Full-Stack Opportunities 🟢' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  Final-year BCA student passionate about designing systems' },
    { type: 'info',    text: '  and building clean, responsive web applications.' },
    { type: 'info',    text: '  Leads database schema design, security rules, and UI workflows.' },
    { type: 'spacer',  text: '' },
  ],

  skills: () => [
    { type: 'info',    text: '  ── CORE & LANGUAGES (Hands-on) ─────────────────' },
    { type: 'success', text: '  ● HTML5       ● CSS3       ● JavaScript (Basics)' },
    { type: 'success', text: '  ● Python (Basics)          ● SQL' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  ── BACKEND & DATABASES (Hands-on) ──────────────' },
    { type: 'success', text: '  ● Firebase (Firestore, Auth, Hosting)' },
    { type: 'success', text: '  ● MongoDB     ● REST APIs  ● System Architecture' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  ── AI-ASSISTED FRAMEWORKS (Antigravity) ────────' },
    { type: 'success', text: '  ● React.js    ● TypeScript ● Next.js' },
    { type: 'success', text: '  ● Tailwind    ● Three.js / React Three Fiber' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  ── DEVELOPER TOOLS & PLATFORMS ─────────────────' },
    { type: 'success', text: '  ● Google Antigravity       ● Git & GitHub' },
    { type: 'success', text: '  ● VS Code                  ● Vercel' },
    { type: 'spacer',  text: '' },
  ],

  projects: () => [
    { type: 'info',    text: '  ── TECHNICAL PROJECTS ──────────────────────────' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  [01] EXACTTOOLKIT — 9-Studio Privacy-First Browser Platform' },
    { type: 'output',  text: '       450+ zero-upload tools (PDF, Image, Video, Audio, AI, Dev & Finance)' },
    { type: 'output',  text: '       Stack: Next.js 15 · React 19 · TypeScript · WASM · ONNX · Cloudflare' },
    { type: 'output',  text: '       Live : exacttoolkit.com' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  [02] SPLITLY — 1st Prize Winner @ INVICTUS 2026-27' },
    { type: 'output',  text: '       Real-Time Group Expense Tracker (Web + Capacitor Android APK)' },
    { type: 'output',  text: '       Stack: React · TypeScript · Firebase RTDB · UPI QR · Cloudflare' },
    { type: 'output',  text: '       Live : splitlyy.pages.dev | github.com/rajashekharexe/Splitwise' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  [03] APEX — AI-Powered Career Planning Platform' },
    { type: 'output',  text: '       3D Career Roadmap OS synthesizing 30-day curriculums via LLMs' },
    { type: 'output',  text: '       Stack: Google Antigravity · R3F · TypeScript · LLM APIs · GSAP' },
    { type: 'output',  text: '       Repo : github.com/rajashekharexe/Apex' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  [04] KAD MULTIPLIER (Soil Multiplier) — E-Commerce' },
    { type: 'output',  text: '       Agricultural e-commerce with real-time Firestore synchronization' },
    { type: 'output',  text: '       Stack: Firebase · Firestore · Auth · React · Tailwind CSS' },
    { type: 'output',  text: '       Repo : github.com/rajashekharexe/Soil-Multiplier-' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  [05] DEVELOPER PORTFOLIO — 3D Interactive Web App' },
    { type: 'output',  text: '       Interactive WebGL physics, canvas shaders & built-in shell' },
    { type: 'output',  text: '       Stack: React · TypeScript · Three.js · Vite · Framer Motion' },
    { type: 'output',  text: '       Live : rajashekhar.pages.dev' },
    { type: 'spacer',  text: '' },
  ],

  experience: () => [
    { type: 'info',    text: '  ── EDUCATION & AWARDS ──────────────────────────' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  Bachelor of Computer Applications (BCA)  (2024 → 2027)' },
    { type: 'output',  text: '  A S Patil College of Commerce (Autonomous), Vijayapura' },
    { type: 'output',  text: '  Coursework: Full-Stack Dev, NoSQL (MongoDB), Data Structures, SDLC' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🥇 1st Prize Winner — INVICTUS 2026-27 (Reverse Engineering)' },
    { type: 'output',  text: '  Dept. of CSE, BLDEA CET Vijayapura (9 Dec 2026)' },
    { type: 'output',  text: '  Reverse-engineered Splitwise & built Splitly (Web + APK) with live RTDB & UPI QR' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🥈 2nd Place (Runner-Up) — IEEE GAMEATHON' },
    { type: 'output',  text: '  IEEE Student Branch, BLDEA CET Vijayapura (26 Sep 2026)' },
    { type: 'output',  text: '  Engineered an interactive game using AI; awarded for exceptional creativity & tech skills' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🏆 4th Place (out of 69 Teams) — IEEE AI Arena 2.0' },
    { type: 'output',  text: '  IEEE Student Branch, BLDEA CET Vijayapura (Mar 2026)' },
    { type: 'output',  text: '  Judged top 6% on system architecture, model integration & UX' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  📜 Microsoft Certified: Azure AI Apps and Agents Developer Associate' },
    { type: 'output',  text: '  Microsoft (Sep 2026) — Credential ID: BDA7BFE0C929AE66' },
    { type: 'output',  text: '  AI/ML Training: Digital Dreams Institute, Vijayapura' },
    { type: 'spacer',  text: '' },
  ],

  contact: () => [
    { type: 'info',    text: '  ── CONTACT DETAILS ─────────────────────────────' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  📧  Email    :  rajashekhar.exe@gmail.com' },
    { type: 'success', text: '  📱  Phone    :  +91 6366052864' },
    { type: 'success', text: '  📍  Location :  Vijayapura / Bengaluru, Karnataka' },
    { type: 'success', text: '  🐙  GitHub   :  github.com/rajashekharexe' },
    { type: 'success', text: '  💼  LinkedIn :  linkedin.com/in/rajashekhar-exe' },
    { type: 'success', text: '  🌐  Portfolio:  rajashekhar.pages.dev' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  Available for Web Development & Full-Stack Internships.' },
    { type: 'spacer',  text: '' },
  ],

  resume: () => [
    { type: 'info',    text: '  ── RESUME & CREDENTIALS ────────────────────────' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  📄 Resume (PDF):' },
    { type: 'output',  text: '  https://rajashekhar.pages.dev/resume.pdf' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  Direct download link to official formatted PDF.' },
    { type: 'spacer',  text: '' },
  ],

  socials: () => [
    { type: 'info',    text: '  ── CONNECT & PROFILES ──────────────────────────' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🐙 GitHub    :  github.com/rajashekharexe' },
    { type: 'success', text: '  💼 LinkedIn  :  linkedin.com/in/rajashekhar-exe' },
    { type: 'success', text: '  📸 Instagram :  instagram.com/rajashekhar.dev.exe' },
    { type: 'success', text: '  📧 Email     :  rajashekhar.exe@gmail.com' },
    { type: 'success', text: '  📱 Phone     :  +91 6366052864' },
    { type: 'spacer',  text: '' },
  ],

  certs: () => [
    { type: 'info',    text: '  ── VERIFIED CERTIFICATIONS & CREDENTIALS ───────' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  📜 Microsoft Certified: Azure AI Apps & Agents Developer Associate' },
    { type: 'output',  text: '     Issuer        :  Microsoft' },
    { type: 'output',  text: '     Issue Date    :  September 2026' },
    { type: 'output',  text: '     Credential ID :  BDA7BFE0C929AE66' },
    { type: 'output',  text: '     Specialization:  AI/ML Training at Digital Dreams Institute' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🥇 1st Prize Winner — INVICTUS 2026-27 (Reverse Engineering)' },
    { type: 'output',  text: '     Institution   :  Dept. of CSE, BLDEA CET Vijayapura (Dec 2026)' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🥈 2nd Place (Runner-Up) — IEEE GAMEATHON' },
    { type: 'output',  text: '     Institution   :  BLDEA CET Vijayapura (Sep 2026)' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  🏆 4th Place (out of 69 Teams) — IEEE AI Arena 2.0' },
    { type: 'output',  text: '     Institution   :  BLDEA CET Vijayapura (Mar 2026)' },
    { type: 'spacer',  text: '' },
  ],

  certifications: () => COMMANDS.certs(),

  ai: () => [
    { type: 'info',    text: '  ── AI-EMPOWERED DEVELOPMENT ─────────────────────' },
    { type: 'spacer',  text: '' },
    { type: 'output',  text: '  I don\'t just use AI as a tool — I integrate it' },
    { type: 'output',  text: '  as a core engineering workflow:' },
    { type: 'spacer',  text: '' },
    { type: 'success', text: '  › AI Agent Orchestration  → Automate complex pipelines' },
    { type: 'success', text: '  › Prompt Engineering       → Precision-guided code gen' },
    { type: 'success', text: '  › LLM-Assisted Design      → Architecture at 10× speed' },
    { type: 'success', text: '  › AI-Driven Testing        → Smarter, faster QA' },
    { type: 'spacer',  text: '' },
    { type: 'info',    text: '  Every project in this portfolio was architected' },
    { type: 'info',    text: '  and built using advanced AI-empowered workflows.' },
    { type: 'spacer',  text: '' },
  ],

  ls: () => [
    { type: 'output',  text: '  drwxr-xr-x  hero/         → Landing & intro section' },
    { type: 'output',  text: '  drwxr-xr-x  skills/       → Tech stack & specializations' },
    { type: 'output',  text: '  drwxr-xr-x  projects/     → Portfolio of work' },
    { type: 'output',  text: '  drwxr-xr-x  github-stats/ → Open source activity' },
    { type: 'output',  text: '  drwxr-xr-x  terminal/     → You are here 📍' },
    { type: 'output',  text: '  drwxr-xr-x  experience/   → Work history' },
    { type: 'output',  text: '  drwxr-xr-x  contact/      → Get in touch' },
    { type: 'output',  text: '  -rw-r--r--  README.md     → Open to opportunities' },
    { type: 'spacer',  text: '' },
  ],

  date: () => [
    {
      type: 'success',
      text: `  ${new Date().toLocaleString('en-IN', {
        weekday: 'long', year: 'numeric', month: 'long',
        day: 'numeric', hour: '2-digit', minute: '2-digit',
        second: '2-digit', timeZoneName: 'short',
      })}`,
    },
    { type: 'spacer', text: '' },
  ],

  sudo: () => [
    { type: 'error',  text: '  [sudo] password for guest: ************' },
    { type: 'error',  text: '  sudo: permission denied. This incident has been reported. 🚨' },
    { type: 'spacer', text: '' },
  ],
}

/**
 * Terminal (Main Component)
 * 
 * WHAT IT DOES:
 * Renders a fully functional, interactive command-line interface directly on the website.
 * 
 * HOW IT WORKS:
 * - `input` tracks what the user is currently typing.
 * - `history` is an array of all previous inputs and outputs.
 * - `handleCommand` intercepts the Enter key, checks if the typed command exists in the `COMMANDS` object above, and appends the response to `history`.
 * - It also handles Arrow Up/Down for command history, and Tab for autocomplete.
 */
export function Terminal() {
  const { playType } = useSoundEffects()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<HistoryLine[]>(BOOT_LINES)
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [blink, setBlink] = useState(true)
  const inputRef  = useRef<HTMLInputElement>(null)
  const bottomRef  = useRef<HTMLDivElement>(null)
  const bodyRef    = useRef<HTMLDivElement>(null)   // terminal scroll container

  // Scroll ONLY the terminal body — never the page
  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [history])

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setBlink(b => !b), 530)
    return () => clearInterval(id)
  }, [])

  const handleCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    setCmdHistory(prev => [...prev, trimmed])
    setHistoryIdx(-1)
    setHistory(prev => [...prev, { type: 'input', text: cmd }])

    if (trimmed === 'clear') {
      setHistory([])
      return
    }

    const fn = COMMANDS[trimmed]
    if (fn) {
      setHistory(prev => [...prev, ...fn()])
    } else {
      setHistory(prev => [
        ...prev,
        { type: 'error', text: `  bash: ${trimmed}: command not found. Type "help" for available commands.` },
        { type: 'spacer', text: '' },
      ])
    }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIdx = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(newIdx)
      setInput(cmdHistory[cmdHistory.length - 1 - newIdx] ?? '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIdx = Math.max(historyIdx - 1, -1)
      setHistoryIdx(newIdx)
      setInput(newIdx === -1 ? '' : cmdHistory[cmdHistory.length - 1 - newIdx] ?? '')
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const cmds = Object.keys(COMMANDS).concat(['clear'])
      const match = cmds.find(c => c.startsWith(input.toLowerCase()))
      if (match) setInput(match)
    }
  }

  const lineColor = (type: HistoryLine['type']) => {
    switch (type) {
      case 'input':   return 'text-white'
      case 'success': return 'text-green-400'
      case 'info':    return 'text-cyan-400'
      case 'error':   return 'text-red-400'
      case 'system':  return 'text-neutral-600'
      case 'spacer':  return ''
      default:        return 'text-neutral-300'
    }
  }

  return (
    <section className="py-24 px-8 bg-neutral-50/50 border-t border-neutral-100">
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.1 } } }}
        className="text-center mb-12"
      >
        <h2 className="text-[2.5rem] md:text-[4rem] font-display font-black uppercase leading-[0.9] tracking-tight mb-4 text-neutral-900 flex flex-col items-center">
          <div className="overflow-hidden pb-2" style={{ perspective: 1000 }}>
            <motion.div variants={{ hidden: { y: "120%", rotateX: -90, opacity: 0 }, visible: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } } }} style={{ transformOrigin: "top center" }}>
              <TextRepel text="Command" radius={100} strength={35} />
            </motion.div>
          </div>
          <div className="overflow-hidden pb-2" style={{ perspective: 1000 }}>
            <motion.div variants={{ hidden: { y: "120%", rotateX: -90, opacity: 0 }, visible: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } } }} style={{ transformOrigin: "top center" }}>
              <TextRepel text="Center"  radius={100} strength={35} />
            </motion.div>
          </div>
        </h2>
        <p className="text-neutral-500 font-medium max-w-sm mx-auto">
          Interact directly with the system. Try{' '}
          {['whoami', 'skills', 'projects'].map((cmd, i) => (
            <span key={cmd}>
              <button
                onClick={() => handleCommand(cmd)}
                className="font-mono text-sm bg-neutral-900 text-orange-400 px-1.5 py-0.5 rounded hover:bg-neutral-700 transition-colors cursor-pointer"
              >
                {cmd}
              </button>
              {i < 2 ? ', ' : ''}
            </span>
          ))}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className="w-full max-w-4xl mx-auto bg-[#0d1117] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl cursor-text"
        data-cursor="text"
      >
        {/* Mac-style header */}
        <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-neutral-800">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto text-xs font-mono font-semibold text-neutral-500">
            ~/guest@rajashekhar_os — bash
          </div>
          <div className="text-[10px] font-mono text-neutral-700 hidden sm:block">
            ↑↓ history · Tab autocomplete
          </div>
        </div>

        {/* Terminal body — ref here so we scroll it directly */}
        <div ref={bodyRef} className="p-5 h-80 overflow-y-auto font-mono text-sm scrollbar-hide">
          <div className="flex flex-col gap-0.5">
            {history.map((line, i) => (
              <div key={i} className={`flex leading-relaxed ${lineColor(line.type)}`}>
                {line.type === 'input' && (
                  <span className="text-green-400 mr-2 flex-shrink-0 select-none">
                    rajashekhar@portfolio:~$
                  </span>
                )}
                <span className="whitespace-pre-wrap text-xs md:text-sm">{line.text}</span>
              </div>
            ))}

            {/* Input row */}
            <form
              onSubmit={e => {
                e.preventDefault()
                handleCommand(input)
                setInput('')
              }}
              className="flex items-center mt-1"
            >
              <span className="text-green-400 mr-2 flex-shrink-0 select-none text-xs md:text-sm whitespace-nowrap">
                rajashekhar@portfolio:~$
              </span>
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (!['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Escape'].includes(e.key)) {
                      playType()
                    }
                    handleKeyDown(e)
                  }}
                  className="w-full bg-transparent outline-none border-none text-white text-xs md:text-sm font-mono caret-transparent"
                  autoComplete="off"
                  spellCheck={false}
                />
                {/* Blinking block cursor */}
                <span
                  className="absolute pointer-events-none text-white text-xs md:text-sm font-mono"
                  style={{
                    left: `${input.length}ch`,
                    opacity: blink ? 1 : 0,
                    transition: 'opacity 0.1s',
                  }}
                >
                  █
                </span>
              </div>
            </form>
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Footer status bar */}
        <div className="px-5 py-2 bg-[#161b22] border-t border-neutral-800 flex items-center justify-between text-[10px] font-mono">
          <span className="text-green-500">● ONLINE</span>
          <span className="text-neutral-600">Rajashekhar OS v2.0.0</span>
          <span className="text-neutral-600">{cmdHistory.length} commands run</span>
        </div>
      </motion.div>
    </section>
  )
}
