import { useEffect, useRef, useState, type RefObject } from 'react'
import { SECTIONS, type SectionId } from './config'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Texto que digita e apaga as palavras em loop. */
export function useTyping(words: string[]) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    setText(words[0])
    if (reducedMotion()) return
    let word = 0
    let length = words[0].length
    let deleting = true
    let timer = window.setTimeout(tick, 1500)
    function tick() {
      length += deleting ? -1 : 1
      setText(words[word].slice(0, length))
      let delay = deleting ? 40 : 80
      if (deleting && length === 0) {
        deleting = false
        word = (word + 1) % words.length
        delay = 300
      } else if (!deleting && length === words[word].length) {
        deleting = true
        delay = 1500
      }
      timer = window.setTimeout(tick, delay)
    }
    return () => clearTimeout(timer)
  }, [words])
  return text
}

/** Seção visível no momento, para destacar no menu. */
export function useScrollSpy() {
  const [active, setActive] = useState<SectionId | null>(null)
  useEffect(() => {
    const visible = new Set<string>()
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atEnd ? 'contato' : (SECTIONS.findLast(id => visible.has(id)) ?? null))
    }
    const observer = new IntersectionObserver(entries => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)
      update()
    }, { rootMargin: '-30% 0px -65% 0px' })
    for (const id of SECTIONS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    window.addEventListener('scrollend', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scrollend', update)
    }
  }, [])
  return active
}

/** Esconde e revela ao rolar apenas o que ainda está abaixo da tela. */
export function useReveal() {
  useEffect(() => {
    if (reducedMotion()) return
    const observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        ;(e.target as HTMLElement).dataset.reveal = 'in'
        observer.unobserve(e.target)
      }
      // Margem superior enorme: o que já passou acima da tela numa rolagem rápida também é revelado
    }, { rootMargin: '99999px 0px -40px 0px' })
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    for (const el of items) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue
      el.dataset.reveal = 'wait'
      observer.observe(el)
    }
    return () => {
      observer.disconnect()
      for (const el of items) el.dataset.reveal = ''
    }
  }, [])
}

/** Conta de 0 até o valor quando o elemento entra na tela. */
export function useCounter(ref: RefObject<HTMLElement | null>, value: number) {
  const [count, setCount] = useState(value)
  useEffect(() => {
    if (!ref.current || reducedMotion()) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 900)
        setCount(Math.floor(p * value))
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      setCount(value)
    }
  }, [ref, value])
  return count
}

/** Abre e fecha um <dialog> nativo: foco preso, ESC e fundo inerte vêm do navegador. */
export function useDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('input')?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])
  return ref
}
