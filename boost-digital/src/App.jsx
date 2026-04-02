import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────────────
// NOISE OVERLAY
// ─────────────────────────────────────────────────────
function NoiseOverlay() {
  return (
    <div className="noise-overlay" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  )
}

// ─────────────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={`fixed top-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-4 md:gap-6 px-4 md:px-6 py-3 rounded-full transition-all duration-500 w-[90vw] max-w-2xl ${scrolled ? 'bg-background/80 backdrop-blur-xl border border-primary/20 shadow-lg' : 'bg-transparent'}`}>
      <span className={`font-heading font-black text-sm md:text-base tracking-tight flex-shrink-0 ${scrolled ? 'text-dark' : 'text-white'}`}>
        בוסט דיגיטל
      </span>
      <div className="flex-1" />
      {['שירות', 'תהליך', 'חבילות', 'צור קשר'].map(item => (
        <a key={item} href={`#${item}`}
          className={`link-lift hidden md:block font-heading text-sm transition-colors duration-200 ${scrolled ? 'text-dark/70 hover:text-primary' : 'text-white/80 hover:text-white'}`}>
          {item}
        </a>
      ))}
      <button className="relative overflow-hidden bg-primary text-white font-heading font-bold text-sm px-4 md:px-5 py-2.5 rounded-full btn-magnetic group flex-shrink-0">
        <span className="absolute inset-0 bg-primary-dark translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
        <span className="relative z-10">שיחת ייעוץ</span>
      </button>
    </nav>
  )
}

// ─────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────
function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-item',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
      )
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={ref} className="relative min-h-dvh flex items-end" style={{
      backgroundImage: `linear-gradient(to top, #23232A 0%, rgba(35,35,42,0.7) 40%, rgba(35,35,42,0.15) 100%), url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}>
      <div className="absolute inset-0 bg-gradient-to-bl from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 w-full pb-16 md:pb-28 px-6 md:pr-20">
        <div className="max-w-3xl mr-auto md:mr-auto">
          <p className="hero-item font-mono text-primary text-xs md:text-sm tracking-widest mb-6 opacity-0">
            — דפי נחיתה שמייצרים תוצאות אמיתיות
          </p>
          <h1 className="hero-item font-heading font-bold text-white leading-tight mb-1 opacity-0"
            style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}>
            דף נחיתה שמגייס עבורך
          </h1>
          <h1 className="hero-item font-heading text-primary leading-none mb-8 opacity-0"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.9 }}>
            לקוחות.
          </h1>
          <p className="hero-item font-heading text-white/65 text-base md:text-lg leading-relaxed max-w-lg mb-10 opacity-0">
            אני עוזרת לבעלי עסקים לתרגם את הבידול שלהם לדף מכירה שמייצר פניות ומכירות — לא עוד עמוד יפה. מסר שמוכר.
          </p>
          <div className="hero-item opacity-0">
            <button className="relative overflow-hidden bg-primary text-white font-heading font-bold text-base px-8 py-4 rounded-full btn-magnetic group inline-flex items-center gap-2">
              <span className="absolute inset-0 bg-primary-dark translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10">קביעת שיחת ייעוץ ←</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────
// FEATURE CARDS
// ─────────────────────────────────────────────────────
function ShufflerCard() {
  const LABELS = [
    { title: 'מסר חד ומבדל', sub: 'הלקוח מבין מיד למה אתה' },
    { title: 'הצעת ערך ייחודית', sub: 'מה שרק אתה יכול לתת' },
    { title: 'סיבה ברורה לבחור', sub: 'ה"למה אתה" שמכריע' },
  ]
  const [cards, setCards] = useState(LABELS)
  useEffect(() => {
    const id = setInterval(() => setCards(p => [...p.slice(1), p[0]]), 3000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="bg-background rounded-3xl border border-primary/10 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4 h-full" style={{ minHeight: 320 }}>
      <div>
        <span className="font-mono text-xs text-primary tracking-widest">01 / בידול</span>
        <h3 className="font-heading font-bold text-dark text-lg mt-1">בידול שמדבר בעד עצמו</h3>
        <p className="text-muted text-sm mt-1">לא עוד עמוד יפה — מסר שמוכר</p>
      </div>
      <div className="relative flex-1" style={{ minHeight: 160 }}>
        {cards.map((card, i) => (
          <div key={card.title}
            className="absolute inset-x-0 bg-white rounded-2xl border border-primary/10 p-4"
            style={{
              top: 0,
              zIndex: cards.length - i,
              opacity: i === 0 ? 1 : i === 1 ? 0.65 : 0.35,
              transform: `scale(${1 - i * 0.04}) translateY(${i * 14}px)`,
              transition: 'all 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
              boxShadow: i === 0 ? '0 4px 20px rgba(232,50,122,0.12)' : 'none',
            }}>
            <p className="font-heading font-bold text-dark text-sm">{card.title}</p>
            <p className="text-muted text-xs mt-0.5">{card.sub}</p>
            <div className="mt-2.5 h-1 rounded-full bg-primary/15">
              <div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: i === 0 ? '78%' : '55%' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TypewriterCard() {
  const MSGS = [
    'הלקוח לא קורא — הוא סורק...',
    "הוא שואל: 'האם זה בשבילי?'",
    '3 שניות להחליט אם להישאר...',
    'מסר נכון = פנייה. מסר שגוי = עזיבה.',
    'בנינו זאת לפי הפסיכולוגיה שלו.',
  ]
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [char, setChar] = useState(0)
  useEffect(() => {
    const msg = MSGS[idx]
    if (char < msg.length) {
      const t = setTimeout(() => { setText(msg.slice(0, char + 1)); setChar(c => c + 1) }, 55)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => { setIdx(i => (i + 1) % MSGS.length); setText(''); setChar(0) }, 2200)
    return () => clearTimeout(t)
  }, [char, idx])
  return (
    <div className="bg-background rounded-3xl border border-primary/10 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4 h-full" style={{ minHeight: 320 }}>
      <div>
        <span className="font-mono text-xs text-primary tracking-widest">02 / פסיכולוגיה</span>
        <h3 className="font-heading font-bold text-dark text-lg mt-1">בנוי לפי הפסיכולוגיה האנושית</h3>
        <p className="text-muted text-sm mt-1">הדף מוביל את הלקוח להבין, להרגיש — ולפעול</p>
      </div>
      <div className="flex-1 bg-dark rounded-2xl p-4 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary pulse-dot inline-block" />
          <span className="font-mono text-xs text-muted tracking-widest">Live Feed</span>
        </div>
        <div className="font-mono text-sm text-white/90 leading-relaxed min-h-[4.5rem] flex items-start">
          <span dir="rtl">{text}</span>
          <span className="cursor-blink text-primary font-bold mr-0.5">|</span>
        </div>
        <div className="mt-auto flex gap-1">
          {MSGS.map((_, i) => (
            <div key={i} className="h-0.5 flex-1 rounded-full transition-colors duration-300"
              style={{ background: i === idx ? '#E8327A' : 'rgba(255,255,255,0.15)' }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function SchedulerCard() {
  const DAYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']
  const [activeDay, setActiveDay] = useState(null)
  const [phase, setPhase] = useState('idle')
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 })
  useEffect(() => {
    let t
    const run = () => {
      const d = Math.floor(Math.random() * 7)
      setPhase('moving')
      setCursorPos({ x: 8 + d * 12.5, y: 42 })
      t = setTimeout(() => {
        setPhase('clicking'); setActiveDay(d)
        t = setTimeout(() => {
          setPhase('saving'); setCursorPos({ x: 50, y: 72 })
          t = setTimeout(() => {
            setPhase('done')
            t = setTimeout(() => { setPhase('idle'); setActiveDay(null); t = setTimeout(run, 700) }, 900)
          }, 1000)
        }, 700)
      }, 900)
    }
    t = setTimeout(run, 600)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="bg-background rounded-3xl border border-primary/10 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4 h-full" style={{ minHeight: 320 }}>
      <div>
        <span className="font-mono text-xs text-primary tracking-widest">03 / התאמה</span>
        <h3 className="font-heading font-bold text-dark text-lg mt-1">מדבר ישירות ללקוח שלך</h3>
        <p className="text-muted text-sm mt-1">נוגע בדיוק במה שגורם לו להשאיר פרטים</p>
      </div>
      <div className="flex-1 bg-white rounded-2xl border border-primary/10 p-4 relative overflow-hidden" style={{ minHeight: 160 }}>
        <p className="font-mono text-xs text-muted mb-3 tracking-wider">בחר יום לשיחת ייעוץ</p>
        <div className="flex gap-1 mb-3">
          {DAYS.map((d, i) => (
            <div key={d} className="flex-1 h-9 rounded-xl flex items-center justify-center font-heading font-bold text-xs transition-all duration-300"
              style={{
                background: activeDay === i ? '#E8327A' : '#FAF8F5',
                color: activeDay === i ? 'white' : '#B8B8BD',
                transform: activeDay === i && phase === 'clicking' ? 'scale(0.92)' : 'scale(1)',
                border: activeDay === i ? 'none' : '1px solid rgba(232,50,122,0.1)',
              }}>
              {d}
            </div>
          ))}
        </div>
        <div className="h-9 rounded-xl flex items-center justify-center font-heading font-bold text-sm transition-all duration-300 cursor-pointer"
          style={{
            background: phase === 'done' ? '#E8327A' : '#FCBAEC',
            color: phase === 'done' ? 'white' : '#E8327A',
          }}>
          {phase === 'done' ? '✓ נקבע!' : 'שמירה'}
        </div>
        <svg className="absolute pointer-events-none transition-all duration-700 ease-in-out"
          width="18" height="18" viewBox="0 0 20 20"
          style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%`, opacity: phase === 'idle' ? 0 : 1, transform: 'translate(-50%, -50%)' }}>
          <path d="M1 1 L1 14 L5 10 L8 17 L10 16 L7 9 L12 9 Z" fill="#E8327A" stroke="white" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────
// FEATURES SECTION
// ─────────────────────────────────────────────────────
function Features() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feat-card',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={ref} id="שירות" className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <span className="font-mono text-xs text-primary tracking-widest">מה בונים יחד</span>
          <h2 className="font-heading font-black text-dark mt-3 mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
            שלושה עקרונות.<br /><span className="text-primary">תוצאה אחת.</span>
          </h2>
          <p className="text-muted font-heading text-base md:text-lg max-w-lg mx-auto">
            כל דף שאני בונה מבוסס על שלושה עמודי תווך — בידול, פסיכולוגיה, והתאמה ללקוח.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <div className="feat-card"><ShufflerCard /></div>
          <div className="feat-card"><TypewriterCard /></div>
          <div className="feat-card"><SchedulerCard /></div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────
// PHILOSOPHY
// ─────────────────────────────────────────────────────
function Philosophy() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.phil-word',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 70%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])
  const W = ({ c, children }) => (
    <span className={`phil-word inline-block opacity-0 ${c || ''}`}>{children}&nbsp;</span>
  )
  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 md:px-12 bg-dark overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} />
      <div className="relative z-10 max-w-4xl mx-auto text-right">
        <p className="font-heading font-light text-white/35 text-lg md:text-2xl mb-6 leading-relaxed">
          <W>רוב</W><W>דפי</W><W>הנחיתה</W><W>מתחילים</W><W>מ:</W>
          <br />
          <W>עיצוב</W><W>יפה</W><W>שנראה</W><W>טוב.</W>
        </p>
        <p className="font-heading font-bold text-white text-xl md:text-3xl mb-4 leading-snug">
          <W>אנחנו</W><W>מתחילים</W><W>מ:</W>
        </p>
        <p className="font-heading leading-none mb-12" style={{ fontSize: 'clamp(2.8rem, 9vw, 7.5rem)', fontWeight: 900, letterSpacing: '-0.04em' }}>
          <W c="text-primary">הבידול</W><W c="text-primary">שלך.</W>
        </p>
        <div className="w-16 h-0.5 bg-primary mr-auto mb-8 rounded-full" />
        <p className="font-heading text-white/45 text-base md:text-lg max-w-2xl leading-relaxed">
          כי כשמבינים מה באמת מייחד אותך — כל שאר העיצוב, הקופי, והאסטרטגיה נופלים למקום מעצמם.
        </p>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────
// PROTOCOL — STICKY STACKING
// ─────────────────────────────────────────────────────
function RotatingCirclesSVG() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="80" stroke="rgba(232,50,122,0.15)" strokeWidth="1" />
      <circle cx="100" cy="100" r="60" stroke="rgba(232,50,122,0.25)" strokeWidth="1.5" className="rotate-slow" style={{ transformOrigin: '100px 100px' }} />
      <circle cx="100" cy="100" r="40" stroke="rgba(232,50,122,0.4)" strokeWidth="2" className="rotate-reverse" style={{ transformOrigin: '100px 100px' }} />
      <circle cx="100" cy="100" r="20" fill="rgba(232,50,122,0.15)" stroke="#E8327A" strokeWidth="2" />
      <circle cx="100" cy="100" r="5" fill="#E8327A" />
      {[0,60,120,180,240,300].map(angle => {
        const r80 = 80, rad = angle * Math.PI / 180
        return <circle key={angle} cx={100 + r80 * Math.cos(rad)} cy={100 + r80 * Math.sin(rad)} r="3" fill="rgba(232,50,122,0.4)" />
      })}
    </svg>
  )
}

function LaserGridSVG() {
  const dots = []
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      dots.push({ x: 16 + col * 24, y: 20 + row * 32 })
    }
  }
  return (
    <svg viewBox="0 0 210 180" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="2.5" fill="rgba(232,50,122,0.3)" />
      ))}
      <rect className="laser-line" x="0" y="0" width="210" height="180" fill="none" />
      <rect className="laser-line" x="-210" y="0" width="210" height="180"
        style={{ fill: 'linear-gradient(to right, transparent, rgba(232,50,122,0.5), transparent)' }} />
      <line className="laser-line" x1="0" y1="0" x2="0" y2="180" stroke="rgba(232,50,122,0.7)" strokeWidth="2"
        style={{ filter: 'drop-shadow(0 0 6px rgba(232,50,122,0.8))' }} />
    </svg>
  )
}

function EkgSVG() {
  return (
    <svg viewBox="0 0 400 120" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path className="ekg-path"
        d="M0,60 L40,60 L55,60 L65,20 L75,100 L85,60 L95,60 L110,60 L130,60 L145,60 L155,30 L165,90 L175,60 L190,60 L210,60 L225,60 L240,60 L250,15 L260,105 L270,60 L285,60 L305,60 L320,60 L335,60 L345,25 L355,95 L365,60 L380,60 L400,60"
        stroke="#FCBAEC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0 0 6px rgba(252,186,236,0.6))' }} />
      <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(252,186,236,0.1)" strokeWidth="1" strokeDasharray="4 4" />
    </svg>
  )
}

function Protocol() {
  const sectionRef = useRef(null)
  const c1 = useRef(null), c2 = useRef(null), c3 = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(c1.current, {
        scale: 0.9, opacity: 0.4, filter: 'blur(8px)', ease: 'none',
        scrollTrigger: { trigger: c2.current, start: 'top bottom', end: 'top top', scrub: true }
      })
      gsap.to(c2.current, {
        scale: 0.9, opacity: 0.4, filter: 'blur(8px)', ease: 'none',
        scrollTrigger: { trigger: c3.current, start: 'top bottom', end: 'top top', scrub: true }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])
  const cardBase = 'sticky top-0 h-screen protocol-card flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 px-6 md:px-20 overflow-hidden'
  return (
    <section ref={sectionRef} id="תהליך">
      {/* Card 1 */}
      <div ref={c1} className={cardBase} style={{ zIndex: 1, background: '#FAF8F5' }}>
        <div className="w-full md:w-80 h-64 md:h-80 flex-shrink-0">
          <RotatingCirclesSVG />
        </div>
        <div className="text-right max-w-md">
          <span className="font-mono text-xs text-primary tracking-widest">01</span>
          <h3 className="font-heading font-black text-dark mt-2 mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.03em' }}>
            מגלים<br />את הבידול
          </h3>
          <p className="font-heading text-muted text-base md:text-lg leading-relaxed">
            חושפים את מה שבאמת מייחד אותך — הסיפור שהלקוחות שלך לא שמעו עדיין.
          </p>
        </div>
      </div>
      {/* Card 2 */}
      <div ref={c2} className={cardBase} style={{ zIndex: 2, background: 'rgba(252,186,236,0.18)' }}>
        <div className="w-full md:w-80 h-48 md:h-64 flex-shrink-0 overflow-hidden rounded-2xl bg-dark/5">
          <LaserGridSVG />
        </div>
        <div className="text-right max-w-md">
          <span className="font-mono text-xs text-primary tracking-widest">02</span>
          <h3 className="font-heading font-black text-dark mt-2 mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.03em' }}>
            בונים<br />את המסר
          </h3>
          <p className="font-heading text-muted text-base md:text-lg leading-relaxed">
            מעצבים מסר אסטרטגי שמוביל את הלקוח צעד אחר צעד — מהתעניינות לפעולה.
          </p>
        </div>
      </div>
      {/* Card 3 */}
      <div ref={c3} className={cardBase} style={{ zIndex: 3, background: '#23232A' }}>
        <div className="w-full md:w-96 h-32 md:h-40 flex-shrink-0">
          <EkgSVG />
        </div>
        <div className="text-right max-w-md">
          <span className="font-mono text-xs text-primary tracking-widest">03</span>
          <h3 className="font-heading font-black text-white mt-2 mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.03em' }}>
            מייצרים<br />תוצאות
          </h3>
          <p className="font-heading text-white/50 text-base md:text-lg leading-relaxed">
            דף חי שעובד עבורך 24/7 — מייצר פניות, מוכר, ומגדיל את העסק.
          </p>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────
// PRICING
// ─────────────────────────────────────────────────────
function Pricing() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.price-card',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])
  const plans = [
    {
      name: 'מסר',
      tagline: 'לעסקים שרוצים לבדוק את המים',
      features: ['דף נחיתה אחד', 'עיצוב מותאם מותג', 'קופי מכירתי', 'אופטימיזציה למובייל'],
      cta: 'נתחיל',
      featured: false,
    },
    {
      name: 'מכירות',
      tagline: 'הבחירה הפופולרית',
      features: ['הכל בחבילת מסר', 'אסטרטגיית בידול מלאה', 'בדיקות A/B', '2 סבבי תיקונים', 'ליווי 30 יום'],
      cta: 'קביעת שיחת ייעוץ',
      featured: true,
    },
    {
      name: 'מערכת',
      tagline: 'לעסקים שרוצים מכונת מכירות',
      features: ['הכל בחבילת מכירות', 'מספר דפי נחיתה', 'אינטגרציות CRM', 'ניתוח נתונים חודשי', 'ליווי 90 יום'],
      cta: 'בואו נדבר',
      featured: false,
    },
  ]
  return (
    <section ref={ref} id="חבילות" className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono text-xs text-primary tracking-widest">חבילות</span>
          <h2 className="font-heading font-black text-dark mt-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
            בחרי את החבילה<br /><span className="text-primary">שמתאימה לך.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(plan => (
            <div key={plan.name}
              className={`price-card rounded-3xl p-7 flex flex-col gap-5 opacity-0 transition-shadow duration-300 hover:shadow-xl ${plan.featured
                ? 'bg-primary text-white scale-105 shadow-2xl ring-4 ring-primary/30'
                : 'bg-white border border-primary/10 shadow-sm'}`}>
              <div>
                <p className={`font-mono text-xs tracking-widest mb-2 ${plan.featured ? 'text-white/70' : 'text-primary'}`}>
                  {plan.featured ? '⭐ ' : ''}{plan.tagline}
                </p>
                <h3 className={`font-heading font-black text-2xl ${plan.featured ? 'text-white' : 'text-dark'}`} style={{ letterSpacing: '-0.02em' }}>
                  {plan.name}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5 flex-1">
                {plan.features.map(f => (
                  <li key={f} className={`flex items-center gap-2 font-heading text-sm ${plan.featured ? 'text-white/90' : 'text-dark/70'}`}>
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${plan.featured ? 'bg-white/20' : 'bg-primary/10'}`}>
                      <span className={plan.featured ? 'text-white' : 'text-primary'}>✓</span>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`relative overflow-hidden font-heading font-bold text-sm px-6 py-3.5 rounded-2xl btn-magnetic group w-full ${plan.featured
                ? 'bg-white text-primary hover:bg-primary/10'
                : 'bg-primary text-white'}`}>
                <span className={`absolute inset-0 transition-transform duration-300 ease-out translate-x-full group-hover:translate-x-0 ${plan.featured ? 'bg-primary/10' : 'bg-primary-dark'}`} />
                <span className="relative z-10">{plan.cta} ←</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="צור קשר" className="bg-dark-surface rounded-t-[3rem] px-6 md:px-16 pt-16 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-heading font-black text-white text-2xl mb-3" style={{ letterSpacing: '-0.02em' }}>
              בוסט דיגיטל
            </h3>
            <p className="font-heading text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              תרגום הבידול שלך לדף מכירה שמייצר פניות ומכירות — לא עוד עמוד יפה. מסר שמוכר.
            </p>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 status-pulse inline-block flex-shrink-0" />
              <span className="font-mono text-xs text-green-400/80 tracking-widest">מערכת פעילה</span>
            </div>
          </div>
          {/* Services */}
          <div>
            <p className="font-mono text-xs text-primary tracking-widest mb-4">שירותים</p>
            <ul className="flex flex-col gap-3">
              {['דפי נחיתה', 'קופי מכירתי', 'אסטרטגיית בידול', 'ייעוץ שיווקי'].map(s => (
                <li key={s}>
                  <a href="#" className="link-lift font-heading text-sm text-white/50 hover:text-primary transition-colors duration-200">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Company */}
          <div>
            <p className="font-mono text-xs text-primary tracking-widest mb-4">חברה</p>
            <ul className="flex flex-col gap-3">
              {['אודות', 'תהליך', 'בלוג', 'צור קשר'].map(s => (
                <li key={s}>
                  <a href="#" className="link-lift font-heading text-sm text-white/50 hover:text-primary transition-colors duration-200">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />
        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-heading text-xs text-white/25">
            © 2026 בוסט דיגיטל. כל הזכויות שמורות.
          </p>
          <div className="flex gap-6">
            {['תנאי שימוש', 'מדיניות פרטיות'].map(l => (
              <a key={l} href="#" className="link-lift font-heading text-xs text-white/25 hover:text-white/50 transition-colors duration-200">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <NoiseOverlay />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
