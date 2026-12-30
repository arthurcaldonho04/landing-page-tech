import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { About, Experience } from './components/About'
import { Certificates } from './components/Certificates'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Footer, Hero, Marquee } from './components/Hero'
import { Icon } from './components/icons'
import { Projects } from './components/Projects'
import { EMAIL } from './config'
import { reducedMotion, useReveal } from './hooks'
import { AppContext, dicts, type Lang } from './i18n'

const Palette = lazy(() => import('./components/Palette'))

const store = {
  get: (key: string) => { try { return localStorage.getItem(key) } catch { return null } },
  set: (key: string, value: string) => { try { localStorage.setItem(key, value) } catch { /* armazenamento bloqueado */ } },
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, started = false
    const step = () => {
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      ref.current!.style.transform = `translate(${x}px, ${y}px)`
      // Para de animar quando alcança o mouse
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0
    }
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!started) {
        started = true
        x = tx
        y = ty
        ref.current!.style.opacity = '1'
      }
      frame ||= requestAnimationFrame(step)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div ref={ref} id="cursorGlow" aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-30 opacity-0 transition-opacity duration-500">
      <div className="size-[420px] -translate-1/2 rounded-full bg-[radial-gradient(circle,#06b6d41f,transparent_65%)]" />
    </div>
  )
}

export default function App() {
  const [lang, setLangState] = useState<Lang>('pt')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [palette, setPalette] = useState<'unloaded' | 'open' | 'closed'>('unloaded')
  const [toast, setToast] = useState('')
  const timer = useRef(0)
  const t = dicts[lang]

  useReveal()

  useEffect(() => {
    if (document.documentElement.dataset.theme === 'light') setTheme('light')
    if (store.get('lang') === 'en') setLangState('en')
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return
      e.preventDefault()
      setPalette(p => (p === 'open' ? 'closed' : 'open'))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = t.title
  }, [lang, t])

  const setLang = useCallback((l: Lang) => {
    store.set('lang', l)
    setLangState(l)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    const apply = () => {
      document.documentElement.dataset.theme = next
      flushSync(() => setTheme(next))
    }
    store.set('theme', next)
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(apply)
    else apply()
  }, [])

  const copyEmail = useCallback(async () => {
    let message = t.ui.copied
    try { await navigator.clipboard.writeText(EMAIL) } catch { message = `${t.ui.copyFailed}: ${EMAIL}` }
    setToast(message)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(''), 2500)
  }, [t])

  const app = useMemo(() => ({ t, lang, setLang, theme, toggleTheme, copyEmail }), [t, lang, setLang, theme, toggleTheme, copyEmail])

  return (
    <AppContext value={app}>
      <a href="#conteudo" className="btn btn-solid fixed top-3 left-3 z-50 -translate-y-20 focus:translate-y-0">{t.ui.skip}</a>
      <CursorGlow />
      <Header onSearch={() => setPalette('open')} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Certificates />
        <Experience />
        <Contact />
      </main>
      <Footer />
      {palette !== 'unloaded' && <Suspense><Palette open={palette === 'open'} onClose={() => setPalette('closed')} /></Suspense>}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
        {toast && <p className="flex animate-toast items-center gap-2 rounded-full border border-accent/40 bg-panel px-5 py-3 text-sm shadow-glow"><span className="text-accent"><Icon name="check" size={16} /></span>{toast}</p>}
      </div>
    </AppContext>
  )
}
