import type { ReactNode } from 'react'
import { SOCIAL } from '../config'
import { useApp } from '../i18n'
import { Icon } from './icons'

export function SectionHeader({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div data-reveal="" className="mb-10">
      <p className="mb-3 font-mono text-[13px] text-accent" aria-hidden="true">{number} /</p>
      <h2 className="text-[28px] leading-tight font-bold tracking-tight">{children}</h2>
    </div>
  )
}

export function SocialLinks() {
  const { t } = useApp()
  return (
    <ul className="flex gap-3" aria-label={t.hero.social}>
      {SOCIAL.map(s => (
        <li key={s.id}>
          <a className="icon-btn" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (${t.ui.newTab})`}>
            <Icon name={s.id} />
          </a>
        </li>
      ))}
    </ul>
  )
}
