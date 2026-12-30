import { useEffect, useRef, useState } from 'react'
import { reducedMotion, useDialog } from '../hooks'
import { useApp } from '../i18n'
import { Icon } from './icons'
import { SectionHeader } from './shared'

const FILES = [
  { file: 'imersao_alura_arquitetura_web_ia', width: 1443, height: 1558 },
  { file: 'fernandakipperdev_git_github', width: 1440, height: 1864 },
  { file: 'alura_javascript_consumindo_dados_api', width: 2112, height: 1421 },
  { file: 'alura_javascript_manipulando_dom', width: 2112, height: 1421 },
  { file: 'alura_javascript_conhecendo_arrays', width: 2112, height: 1421 },
  { file: 'alura_logica_programacao_javascript', width: 2107, height: 1413 },
  { file: 'alura_comecando_programacao', width: 2107, height: 1413 },
]

function Lightbox({ index, setIndex }: { index: number | null; setIndex: (i: number | null) => void }) {
  const { t } = useApp()
  const c = t.certs
  const dialog = useDialog(index !== null)
  const [zoom, setZoom] = useState(false)
  useEffect(() => setZoom(false), [index])
  const go = (step: number) => index !== null && setIndex((index + step + FILES.length) % FILES.length)
  const cert = index === null ? null : FILES[index]
  return (
    <dialog ref={dialog} id="lightbox" onClose={() => setIndex(null)} aria-labelledby="lightboxTitle"
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
      onClick={e => e.target === e.currentTarget && setIndex(null)}
      className="m-auto h-[calc(100dvh-24px)] max-h-none w-[min(1100px,calc(100vw-24px))] max-w-none overflow-hidden rounded-3xl border border-line bg-panel">
      {cert && index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h3 id="lightboxTitle" className="truncate font-semibold" aria-live="polite">{c.items[index][0]}</h3>
            <div className="flex gap-2">
              <button type="button" className="icon-btn" aria-label={zoom ? c.zoomOut : c.zoomIn} onClick={() => setZoom(!zoom)}><Icon name={zoom ? 'zoomOut' : 'zoomIn'} /></button>
              <button type="button" className="icon-btn" aria-label={t.ui.close} onClick={() => setIndex(null)}><Icon name="close" /></button>
            </div>
          </div>
          <div className={`min-h-0 flex-1 p-4 ${zoom ? 'overflow-auto' : 'overflow-hidden'}`} tabIndex={zoom ? 0 : -1}>
            <img key={cert.file} src={`/images/certs/${cert.file}.webp`} width={cert.width} height={cert.height} alt={`${c.alt}: ${c.items[index][0]}`}
              onClick={() => setZoom(!zoom)}
              className={zoom ? 'h-auto w-[200%] max-w-none cursor-zoom-out' : 'size-full cursor-zoom-in object-contain'} />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <button type="button" className="icon-btn" aria-label={c.prev} onClick={() => go(-1)}><Icon name="left" /></button>
            <p className="flex items-center gap-4 font-mono text-[13px] text-mut">
              {index + 1} / {FILES.length}
              <a className="text-accent underline underline-offset-4" href={`/certificates/${cert.file}.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`${c.pdf} (${t.ui.newTab})`}>{c.pdf}</a>
            </p>
            <button type="button" className="icon-btn" aria-label={c.next} onClick={() => go(1)}><Icon name="right" /></button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function Certificates() {
  const { t } = useApp()
  const c = t.certs
  const track = useRef<HTMLUListElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = track.current!
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const slide = (dir: number) => {
    const el = track.current!
    el.scrollBy({ left: dir * (el.firstElementChild!.clientWidth + 18), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <section id="certificados" className="pt-28">
      <div className="wrap">
        <SectionHeader number="03">{c.heading}</SectionHeader>
        <div className="-mt-6 mb-8 flex items-end justify-between gap-4">
          <p className="text-mut">{c.intro}</p>
          <div className="flex gap-2">
            <button type="button" id="certPrev" className="icon-btn" disabled={edge.start} onClick={() => slide(-1)} aria-label={c.prev}><Icon name="left" /></button>
            <button type="button" id="certNext" className="icon-btn" disabled={edge.end} onClick={() => slide(1)} aria-label={c.next}><Icon name="right" /></button>
          </div>
        </div>
        <ul ref={track} id="certTrack" data-reveal="" className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-color:var(--accent)_transparent] [scrollbar-width:thin]">
          {FILES.map(({ file }, i) => (
            <li key={file} className="card flex w-[min(320px,82vw)] shrink-0 snap-start flex-col p-5">
              <img src={`/images/certs/${file}-thumb.webp`} alt="" width="560" height="350" loading="lazy" className="mb-5 aspect-[16/10] w-full rounded-xl object-cover object-top" />
              <h3 className="font-semibold">{c.items[i][0]}</h3>
              <p className="mt-2 mb-5 text-[14px] leading-relaxed text-mut">{c.items[i][1]}</p>
              <button type="button" data-cert={file} onClick={() => setIndex(i)} aria-label={`${c.view}: ${c.items[i][0]}`} aria-haspopup="dialog" className="btn btn-line mt-auto !border-accent/40 !text-accent">{c.view}</button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox index={index} setIndex={setIndex} />
    </section>
  )
}
