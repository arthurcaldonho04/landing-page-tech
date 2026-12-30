import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../config'
import { useDialog, useScrollSpy } from '../hooks'
import { useApp } from '../i18n'
import { Icon } from './icons'

function LangSwitch() {
  const { t, lang, setLang } = useApp()
  return (
    <div role="group" aria-label={t.ui.language} className="flex rounded-full border border-line p-[3px] font-mono text-[11px]">
      {(['pt', 'en'] as const).map(l => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
          className={`h-7 rounded-full px-2.5 ${lang === l ? 'bg-cy font-bold text-[#04141a]' : 'text-mut hover:text-text'}`}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function ProgressBar() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      ref.current!.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <div ref={ref} id="progress" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-cy shadow-[0_0_12px_#06b6d4]" />
}

export function Header({ onSearch }: { onSearch: () => void }) {
  const { t, theme, toggleTheme } = useApp()
  const active = useScrollSpy()
  const [menu, setMenu] = useState(false)
  const [shortcut, setShortcut] = useState('Ctrl K')
  const dialog = useDialog(menu)

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.userAgent)) setShortcut('⌘K')
    // Se a janela crescer com o menu aberto, ele não pode ficar preso na tela
    const wide = window.matchMedia('(min-width: 1140px)')
    const close = () => wide.matches && setMenu(false)
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const link = (id: (typeof SECTIONS)[number], className: string) => (
    <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenu(false)}
      className={`${className} transition-colors hover:text-text ${active === id ? 'text-text' : 'text-mut'}`}>
      {t.nav[id]}
    </a>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-lg">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 text-[15px] font-semibold whitespace-nowrap">
          <span aria-hidden="true" className="grid size-[30px] place-items-center rounded-lg border border-accent/50 bg-cy/10 font-mono text-[11px] font-bold text-accent">AC</span>
          <span className="max-[430px]:sr-only">Arthur R. Caldonho</span>
        </a>
        <nav aria-label={t.ui.mainNav} className="hidden min-[1140px]:block">
          <ul className="flex gap-7 text-[13px]">
            {SECTIONS.map(id => <li key={id}>{link(id, 'py-2')}</li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onSearch} aria-keyshortcuts="Control+K Meta+K"
            className="flex h-9 items-center gap-2 rounded-full border border-line bg-panel px-3 text-[12px] text-mut hover:text-text">
            <Icon name="search" size={14} />
            <span className="max-sm:sr-only">{t.ui.search}</span>
            <kbd className="font-mono text-[11px] text-text max-sm:hidden">{shortcut}</kbd>
          </button>
          <button type="button" id="themeToggle" className="icon-btn !size-9" onClick={toggleTheme} aria-label={theme === 'dark' ? t.ui.toLight : t.ui.toDark}>
            <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={15} />
          </button>
          <LangSwitch />
          <button type="button" id="menuToggle" className="icon-btn !size-9 min-[1140px]:!hidden" onClick={() => setMenu(true)} aria-haspopup="dialog" aria-label={t.ui.openMenu}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
      <ProgressBar />

      <dialog ref={dialog} id="mobileMenu" onClose={() => setMenu(false)} aria-label={t.ui.mainNav}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-6">
        <div className="flex justify-end">
          <button type="button" className="icon-btn" onClick={() => setMenu(false)} aria-label={t.ui.close}><Icon name="close" /></button>
        </div>
        <ul className="mt-6 flex flex-col">
          {SECTIONS.map(id => <li key={id} className="border-b border-line">{link(id, 'block py-4 text-2xl font-semibold')}</li>)}
        </ul>
      </dialog>
    </header>
  )
}
