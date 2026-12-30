import { useState, type FormEvent } from 'react'
import { EMAIL, FORMSPREE_ID } from '../config'
import { useApp } from '../i18n'
import { Icon } from './icons'
import { SectionHeader, SocialLinks } from './shared'

type Field = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'draft' | 'failed'
const FIELDS: Field[] = ['name', 'email', 'message']

export function Contact() {
  const { t, copyEmail } = useApp()
  const c = t.contact
  const [errors, setErrors] = useState<Field[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const messages = { name: c.nameError, email: c.emailError, message: c.messageError }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (f: Field) => String(data.get(f) ?? '').trim()
    const invalid = FIELDS.filter(f =>
      f === 'name' ? !value(f) : f === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value(f)) : value(f).length < 10)
    setErrors(invalid)
    if (invalid.length) {
      setStatus('idle')
      form.querySelector<HTMLElement>(`[name=${invalid[0]}]`)?.focus()
      return
    }
    if (!FORMSPREE_ID) {
      const body = `${value('message')}\n\n${value('name')} <${value('email')}>`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(body)}`
      setStatus('draft')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      setStatus(res.ok ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  const field = (name: Field, autoComplete?: string) => {
    const invalid = errors.includes(name)
    const props = {
      id: `contact-${name}`, name, autoComplete, className: 'field', 'aria-required': true, 'aria-invalid': invalid, 'aria-describedby': invalid ? `error-${name}` : undefined,
      onChange: () => invalid && setErrors(errors.filter(f => f !== name)),
    }
    return (
      <div>
        <label htmlFor={props.id} className="mb-2 block text-[13px] font-medium">{c[name]}</label>
        {name === 'message' ? <textarea {...props} rows={5} /> : <input {...props} type={name === 'email' ? 'email' : 'text'} />}
        {invalid && <p id={`error-${name}`} className="mt-1.5 text-[13px] text-red-400 light:text-red-700">{messages[name]}</p>}
      </div>
    )
  }

  return (
    <section id="contato" className="py-28">
      <div className="wrap">
        <SectionHeader number="05">{c.heading}</SectionHeader>
        <div data-reveal="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          {status === 'sent' ? (
            <div role="status" className="card flex min-h-80 flex-col items-center justify-center gap-3 p-8 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-cy text-[#04141a] shadow-glow"><Icon name="check" size={34} /></span>
              <p className="mt-2 text-xl font-bold">{c.sent}</p>
              <p className="text-mut">{c.sentText}</p>
              <button type="button" className="btn btn-line mt-3" onClick={() => setStatus('idle')}>{c.another}</button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="card space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">{field('name', 'name')}{field('email', 'email')}</div>
              {field('message')}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>{status === 'sending' ? c.sending : c.send}</button>
              <p role="status" className="text-[14px] text-mut empty:hidden">
                {status === 'failed' && <>{c.failed} {EMAIL}.</>}
                {status === 'draft' && <>{c.draft} {EMAIL}.</>}
              </p>
            </form>
          )}
          <div className="card flex flex-col gap-7 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="text-accent"><Icon name="mail" size={20} /></span>
              <a href={`mailto:${EMAIL}`} className="min-w-0 text-[15px] font-medium break-all max-sm:text-[13px] hover:text-accent">{EMAIL}</a>
              <button type="button" id="copyEmail" className="icon-btn ml-auto" onClick={copyEmail} aria-label={t.ui.copyEmail}><Icon name="copy" size={16} /></button>
            </div>
            <p className="flex items-center gap-3 text-[15px]"><span className="text-accent"><Icon name="pin" size={20} /></span>{t.about.place}</p>
            <div className="mt-auto border-t border-line pt-6"><SocialLinks /></div>
          </div>
        </div>
      </div>
    </section>
  )
}
