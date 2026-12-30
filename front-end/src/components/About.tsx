import { useRef } from 'react'
import { useCounter } from '../hooks'
import { useApp } from '../i18n'
import { Icon } from './icons'
import { SectionHeader } from './shared'

const SKILLS = [
  ['js', 'javascriptlogo'], ['node', 'nodejslogo'], ['rn', 'reactlogo'], ['react', 'reactlogo'], ['html', 'html5logo'],
  ['css', 'css3logo'], ['python', 'pythonlogo'], ['git', 'gitlogo'], ['ai', 'ailogo'], ['playwright', 'playwrightlogo'],
] as const

export function About() {
  const { t } = useApp()
  const counter = useRef<HTMLParagraphElement>(null)
  const count = useCounter(counter, 2)
  return (
    <>
      <section id="sobre" className="pt-24">
        <div className="wrap">
          <SectionHeader number="01">{t.about.heading}</SectionHeader>
          <div data-reveal="" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[212px]">
            <div className="card relative flex flex-col justify-between gap-10 overflow-hidden p-8 sm:col-span-2 lg:row-span-2">
              <div aria-hidden="true" className="absolute -top-24 -right-24 size-96 rounded-full bg-cy/15 blur-3xl" />
              <span className="relative text-accent"><Icon name="cap" size={34} /></span>
              <div className="relative">
                <h3 className="text-3xl font-bold tracking-tight xl:text-[40px]">{t.about.degree}</h3>
                <p className="mt-2 text-[15px] text-accent">{t.about.graduated}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-mut">{t.about.text}</p>
              </div>
            </div>
            <div className="card flex min-h-44 flex-col justify-between p-6">
              <p className="text-[13px] text-mut">{t.about.featured}</p>
              <p ref={counter} className="text-6xl leading-none font-extrabold text-accent">{count}</p>
            </div>
            <div className="card dots relative min-h-44 overflow-hidden p-6">
              <svg aria-hidden="true" viewBox="0 0 284 212" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#06b6d4" strokeOpacity=".45" className="absolute inset-0 size-full">
                <path d="M0 135C60 95 105 92 160 122s85 15 124-30M44 22c24 70 48 118 84 168M198 22c-20 70 0 118 42 168" />
              </svg>
              <p className="relative text-[15px] font-semibold">{t.about.place}</p>
              <span aria-hidden="true" className="absolute top-1/2 left-[57%] size-3 rounded-full bg-cy ring-[6px] ring-cy/25">
                <span className="absolute inset-0 animate-ping rounded-full bg-cy" />
              </span>
            </div>
            <div className="card min-h-44 p-6">
              <p className="text-[13px] text-mut">{t.about.stack}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-2 gap-y-3.5 font-mono text-[12.5px] whitespace-nowrap">
                {['React Native', 'Node.js', 'Python', 'Playwright', 'JavaScript', 'React'].map(s => (
                  <li key={s}><span aria-hidden="true" className="mr-1.5 text-accent">›</span>{s}</li>
                ))}
              </ul>
            </div>
            <div className="flex min-h-44 flex-col justify-between rounded-[22px] bg-cy p-6 text-[#04141a]">
              <Icon name="sun" size={24} />
              <p className="text-[22px] font-bold">{t.about.ai}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="competencias" className="pt-16">
        <div className="wrap">
          <h2 data-reveal="" className="mb-6 text-xl font-bold tracking-tight">{t.skillsHeading}</h2>
          <ul data-reveal="" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SKILLS.map(([id, icon]) => (
              <li key={id} className="card !rounded-[20px] p-5 transition-colors hover:border-accent/60 max-lg:flex max-lg:gap-4">
                <img src={`/images/${icon}.svg`} alt="" width="28" height="28" loading="lazy" className="size-7 shrink-0 lg:mb-4" />
                <div>
                  <h3 className="text-[15px] font-semibold">{t.skills[id][0]}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-mut">{t.skills[id][1]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export function Experience() {
  const { t } = useApp()
  return (
    <section id="experiencia" className="pt-28">
      <div className="wrap">
        <SectionHeader number="04">{t.experience.heading}</SectionHeader>
        <ol className="ml-1.5 max-w-3xl border-l border-line">
          {t.experience.items.map(([role, period, text]) => (
            <li key={role} data-reveal="" className="relative pb-12 pl-8 last:pb-2">
              <span aria-hidden="true" className="absolute top-1.5 -left-[6.5px] size-3 rounded-full bg-cy ring-4 ring-cy/20" />
              <h3 className="text-lg font-semibold">{role}</h3>
              <p className="mt-1 font-mono text-[13px] text-accent">{period}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-mut">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
