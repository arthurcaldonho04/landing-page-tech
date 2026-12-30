import { HAS_RESUME, RESUME_URL } from '../config'
import { useTyping } from '../hooks'
import { useApp } from '../i18n'
import { Icon } from './icons'
import { SocialLinks } from './shared'

export function Hero() {
  const { t } = useApp()
  const typed = useTyping(t.hero.words)
  return (
    <section id="home" className="dots relative flex min-h-[min(100svh,900px)] items-center overflow-hidden pt-28 pb-16 lg:min-h-[calc(min(100svh,900px)-64px)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[10%] -left-40 size-[480px] animate-blob rounded-full bg-cy/25 blur-[80px] light:bg-cy/15" />
        <div className="absolute right-0 bottom-0 size-[420px] animate-blob rounded-full bg-teal-500/20 blur-[80px] [animation-delay:-7s] light:bg-teal-500/10" />
      </div>
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
        <div className="max-lg:order-2 lg:col-span-7">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-cy/10 px-3.5 py-1.5 text-[12px] text-accent">
            <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-accent" />
            {t.hero.available}
          </p>
          <h1 className="text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-[64px] xl:text-[84px]">
            {t.hero.hello} <span className="block text-accent">Arthur</span>
          </h1>
          <p className="mt-7 min-h-[1.6em] font-mono text-[15px] sm:text-[17px]">
            <span className="sr-only">Software Developer: {t.hero.words.join(', ')}</span>
            <span aria-hidden="true">
              <span className="text-mut">Software Developer <span className="opacity-50 max-sm:hidden">|</span> </span>
              <span className="whitespace-nowrap max-sm:block"><span id="typed">{typed}</span><span className="animate-blink text-accent">_</span></span>
            </span>
          </p>
          <p className="mt-5 max-w-[520px] leading-relaxed text-mut">{t.hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="btn btn-solid">{t.hero.projects}</a>
            {HAS_RESUME
              ? <a href={RESUME_URL} download="Arthur-R-Caldonho.pdf" className="btn btn-line">{t.hero.resume}</a>
              : <a href="#contato" className="btn btn-line">{t.hero.talk}</a>}
            <span aria-hidden="true" className="mx-3 h-8 w-px bg-line max-sm:hidden" />
            <SocialLinks />
          </div>
        </div>
        <div className="relative w-full max-w-[380px] max-lg:max-w-[280px] lg:col-span-5 lg:justify-self-end">
          <div className="rounded-[48px] border border-cy/60 bg-cy/15 p-2 shadow-[0_0_90px_#06b6d455]">
            <img src="/images/portrait.webp" srcSet="/images/portrait-480.webp 480w, /images/portrait.webp 800w" sizes="(min-width: 1024px) 364px, 264px"
              width="800" height="800" alt={t.hero.photo} fetchPriority="high" className="block h-auto w-full rounded-[40px]" />
          </div>
          <p aria-hidden="true" className="absolute -bottom-4 -left-3 rounded-2xl border border-line bg-panel px-4 py-2.5 font-mono text-[12px] shadow-xl sm:-left-6">
            <span className="text-accent">$</span> npx arthur --hire
          </p>
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const { t } = useApp()
  const items = ['JavaScript', 'Node.js', 'React Native', 'React', 'HTML', 'CSS', 'Python', 'Git', 'Playwright', t.marqueeAi]
  return (
    <div aria-hidden="true" className="group overflow-hidden border-y border-line bg-panel py-5">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center font-mono text-sm text-mut">
            {item}<span className="mx-14 text-[10px] text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Footer() {
  const { t } = useApp()
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 text-[13px] text-mut">
        <p>© 2026 Arthur R. Caldonho — {t.footer.rights}</p>
        <p>{t.footer.made} <span className="text-accent">♥</span> {t.footer.and}</p>
        <a href="#home" className="icon-btn" aria-label={t.ui.backToTop}><Icon name="up" /></a>
      </div>
    </footer>
  )
}
