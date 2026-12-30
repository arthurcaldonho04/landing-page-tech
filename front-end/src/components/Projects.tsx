import { useEffect, useState, type PointerEvent, type ReactNode } from 'react'
import { CLAREIA_CODE, CLAREIA_SITE } from '../config'
import { reducedMotion } from '../hooks'
import { useApp } from '../i18n'
import { SectionHeader } from './shared'

function TiltCard({ base, children }: { base: string; children: ReactNode }) {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    e.currentTarget.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
    e.currentTarget.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`)
  }
  const leave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty('--ry')
    e.currentTarget.style.removeProperty('--rx')
  }
  return (
    <article onPointerMove={move} onPointerLeave={leave} style={{ '--base': base } as React.CSSProperties}
      className="card tilt flex h-full flex-col !rounded-3xl p-5 sm:p-8">
      {children}
    </article>
  )
}

function Tags({ items }: { items: string[] }) {
  const { t } = useApp()
  return <ul aria-label={t.projects.techs} className="flex flex-wrap gap-2">{items.map(i => <li key={i} className="tag">{i}</li>)}</ul>
}

function Phone() {
  const { t } = useApp()
  const p = t.projects
  const [screen, setScreen] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto || reducedMotion()) return
    const timer = setInterval(() => setScreen(s => 1 - s), 4500)
    return () => clearInterval(timer)
  }, [auto])
  const shots = [['wayback-bussola', p.compassAlt, p.compass], ['wayback-mapa', p.mapAlt, p.map]]
  return (
    <div className="dots relative flex h-[380px] items-center justify-center rounded-2xl max-sm:justify-start max-sm:pl-5">
      <div className="relative aspect-[420/911] h-[330px] overflow-hidden rounded-[26px] border-[5px] border-[#1f2c3a] bg-[#f2f5f9] shadow-2xl">
        {shots.map(([file, alt], i) => (
          <img key={file} src={`/images/${file}.webp`} alt={alt} aria-hidden={screen !== i} width="420" height="911" loading="lazy"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${screen === i ? '' : 'opacity-0'}`} />
        ))}
      </div>
      <div role="group" aria-label={p.screens} className="absolute top-3 right-3 flex flex-col gap-2">
        {shots.map(([file, , label], i) => (
          <button key={file} type="button" aria-pressed={screen === i} onClick={() => { setAuto(false); setScreen(i) }}
            className={`rounded-full border px-3 py-1.5 text-[12px] ${screen === i ? 'border-accent text-accent' : 'border-line bg-panel text-mut hover:text-text'}`}>
            {label}
          </button>
        ))}
      </div>
      <p className={`absolute bottom-0 left-0 text-[10px] text-mut transition-opacity ${screen === 1 ? '' : 'opacity-0'}`}>{p.mapCredit}</p>
    </div>
  )
}

export function Projects() {
  const { t } = useApp()
  const p = t.projects
  return (
    <section id="projetos" className="pt-28">
      <div className="wrap">
        <SectionHeader number="02">{p.heading}</SectionHeader>
        <p className="-mt-6 mb-10 text-mut">{p.intro}</p>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-11">
          <div data-reveal="">
            <TiltCard base="4deg">
              <Phone />
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <h3 className="text-[22px] font-bold">Wayback</h3>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] text-amber-300 light:border-amber-700/40 light:text-amber-800">{p.testing}</span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-mut">{p.wayback}</p>
              <ul className="mt-4 mb-6 space-y-2 text-[14px] text-mut">
                {p.features.map(f => <li key={f} className="flex gap-2"><span aria-hidden="true" className="font-mono text-accent">›</span>{f}</li>)}
              </ul>
              <div className="mt-auto"><Tags items={['React Native']} /></div>
            </TiltCard>
          </div>
          <div data-reveal="">
            <TiltCard base="-4deg">
              <div className="flex h-[380px] items-center max-sm:h-auto">
                <div className="w-full overflow-hidden rounded-2xl border border-line bg-ink">
                  <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
                    {[0, 1, 2].map(i => <span key={i} aria-hidden="true" className="size-2 rounded-full bg-mut/40" />)}
                    <span className="ml-3 font-mono text-[10px] text-mut">clareiapage.vercel.app</span>
                  </div>
                  <img src="/images/clareia.webp" alt={p.clareiaAlt} width="1000" height="625" loading="lazy" className="block h-auto w-full" />
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <h3 className="text-[22px] font-bold">Clareia</h3>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] text-emerald-300 light:border-emerald-700/40 light:text-emerald-800">{p.live}</span>
              </div>
              <p className="mt-3 mb-6 text-[15px] leading-relaxed text-mut">{p.clareia}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                <Tags items={['HTML', 'CSS', 'JavaScript']} />
                <div className="flex gap-2">
                  <a className="btn btn-solid !px-4" href={CLAREIA_SITE} target="_blank" rel="noopener noreferrer" aria-label={`${p.site}: Clareia (${t.ui.newTab})`}>{p.site}</a>
                  <a className="btn btn-line !px-4" href={CLAREIA_CODE} target="_blank" rel="noopener noreferrer" aria-label={`${p.code}: Clareia (${t.ui.newTab})`}>{p.code}</a>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
