'use client'

import { useActionState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { submitContact, type ContactState } from '@/app/contact/actions'
import { buttonClass } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

const initial: ContactState = { status: 'idle' }
const subjects = ['ثبت‌نام', 'مشاوره', 'همکاری', 'پشتیبانی سامانه', 'سایر']

const fieldClass =
  'w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-ring/15 aria-invalid:border-destructive'

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial)

  if (state.status === 'success') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-10 text-center" role="status">
        <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-foreground">با تشکر از شما</h2>
        <p className="max-w-sm leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  const err = state.errors ?? {}

  return (
    <form action={action} noValidate className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 md:p-10">
      <div>
        <h2 className="text-2xl font-extrabold text-foreground">فرم تماس</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">فیلدهای ستاره‌دار الزامی هستند.</p>
      </div>

      {state.status === 'error' && (
        <p role="alert" className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="نام و نام خانوادگی" error={err.name} required>
          <input id="name" name="name" autoComplete="name" required maxLength={80} aria-invalid={!!err.name} aria-describedby={err.name ? 'name-error' : undefined} className={fieldClass} />
        </Field>
        <Field id="email" label="ایمیل" error={err.email} required>
          <input id="email" name="email" type="email" dir="ltr" autoComplete="email" required maxLength={120} aria-invalid={!!err.email} aria-describedby={err.email ? 'email-error' : undefined} className={cn(fieldClass, 'text-right')} />
        </Field>
        <Field id="phone" label="شماره تماس" error={err.phone}>
          <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={16} aria-invalid={!!err.phone} aria-describedby={err.phone ? 'phone-error' : undefined} className={cn(fieldClass, 'text-right')} />
        </Field>
        <Field id="subject" label="موضوع پیام" error={err.subject} required>
          <select id="subject" name="subject" required defaultValue="" aria-invalid={!!err.subject} aria-describedby={err.subject ? 'subject-error' : undefined} className={fieldClass}>
            <option value="" disabled>
              انتخاب کنید
            </option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="متن پیام" error={err.message} required>
        <textarea id="message" name="message" rows={6} required maxLength={2000} aria-invalid={!!err.message} aria-describedby={err.message ? 'message-error' : undefined} className={cn(fieldClass, 'resize-none leading-relaxed')} />
      </Field>

      <button type="submit" disabled={pending} className={buttonClass('primary', 'self-start disabled:opacity-60')}>
        {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
        {pending ? 'در حال ارسال...' : 'ارسال پیام'}
      </button>
    </form>
  )
}
