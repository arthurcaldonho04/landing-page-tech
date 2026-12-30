import { Command } from 'cmdk'
import { useDialog } from '../hooks'
import { HAS_RESUME, RESUME_URL, SECTIONS, SOCIAL } from '../config'
import { useApp } from '../i18n'
import { Icon, type IconName } from './icons'

export default function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang, setLang, toggleTheme, copyEmail } = useApp()
  const dialog = useDialog(open)
  const p = t.palette
  // Fecha antes de agir: o <dialog> trava a rolagem da página enquanto está aberto
  const run = (action: () => void) => () => {
    dialog.current?.close()
    requestAnimationFrame(action)
  }
  const item = (label: string, icon: IconName, action: () => void) => (
    <Command.Item key={label} value={label} onSelect={run(action)}><Icon name={icon} size={16} />{label}</Command.Item>
  )
  return (
    <dialog ref={dialog} id="palette" onClose={onClose} aria-label={p.title} onClick={e => e.target === e.currentTarget && onClose()}
      className="mx-auto mt-[12vh] mb-auto w-[min(560px,calc(100vw-32px))] rounded-3xl border border-line bg-panel/90 shadow-2xl backdrop-blur-xl">
      {open && (
        <Command label={p.title} loop>
          <div className="flex items-center gap-3 border-b border-line px-5 text-mut">
            <Icon name="search" size={16} />
            <Command.Input placeholder={p.placeholder} className="h-14 w-full bg-transparent text-base text-text outline-none placeholder:text-mut" />
            <kbd className="tag !text-[11px]">ESC</kbd>
          </div>
          <Command.List className="max-h-[50vh] overflow-y-auto p-2">
            <Command.Empty className="p-6 text-center text-sm text-mut">{p.empty}</Command.Empty>
            <Command.Group heading={p.go}>
              {SECTIONS.map(id => item(t.nav[id], 'arrow', () => document.getElementById(id)?.scrollIntoView()))}
            </Command.Group>
            <Command.Group heading={p.actions}>
              {SOCIAL.filter(s => s.id !== 'instagram').map(s => item(`${p.open} ${s.label}`, s.id, () => window.open(s.url, '_blank', 'noopener,noreferrer')))}
              {item(t.ui.copyEmail, 'copy', copyEmail)}
              {HAS_RESUME && item(t.hero.resume, 'download', () => {
                const a = document.createElement('a')
                a.href = RESUME_URL
                a.download = 'Arthur-R-Caldonho.pdf'
                a.click()
              })}
              {item(p.theme, 'sun', toggleTheme)}
              {item(p.lang, 'globe', () => setLang(lang === 'pt' ? 'en' : 'pt'))}
            </Command.Group>
          </Command.List>
        </Command>
      )}
    </dialog>
  )
}
