'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { CheckCircle2, GraduationCap, Loader2 } from 'lucide-react'
import { submitRegistration, type RegisterState } from '@/app/register/actions'
import { buttonClass } from '@/components/site/primitives'
import { programs, toPersianDigits } from '@/lib/data'
import { cn } from '@/lib/utils'

const initial: RegisterState = { status: 'idle' }
const roles = ['دانش‌آموز', 'دانشجو', 'والدین', 'استاد', 'سازمان همکار']

const fieldClass =
  'w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-ring/15 aria-invalid:border-destructive'

function Field({ id, label, error, required, children }: { id: string; label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

export function RegisterForm({ defaultProgram }: { defaultProgram?: string }) {
  const [state, action, pending] = useActionState(submitRegistration, initial)

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center gap-5 rounded-3xl border border-border bg-card p-10 text-center md:p-14">
        <span className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-extrabold text-foreground">ثبت‌نام با موفقیت انجام شد</h2>
        <p className="max-w-md leading-relaxed text-muted-foreground">{state.message}</p>
        <p className="rounded-2xl bg-accent px-6 py-3 font-bold text-accent-foreground">
          {'کد رهگیری: '}
          <span dir="ltr">{state.trackingCode}</span>
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/programs" className={buttonClass('primary')}>مشاهده برنامه‌ها</Link>
          <Link href="/" className={buttonClass('outline')}>بازگشت به خانه</Link>
        </div>
      </div>
    )
  }

  const err = state.errors ?? {}
  const aria = (k: keyof typeof err) => ({ 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${k}-error` : undefined })

  return (
    <form action={action} noValidate className="flex flex-col gap-8 rounded-3xl border border-border bg-card p-6 md:p-10">
      {state.status === 'error' && (
        <p role="alert" className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{state.message}</p>
      )}

      <fieldset className="flex flex-col gap-5">
        <legend className="mb-5 flex items-center gap-3 text-lg font-bold text-foreground">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">{toPersianDigits(1)}</span>
          اطلاعات فردی
        </legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field id="name" label="نام و نام خانوادگی" error={err.name} required>
            <input id="name" name="name" autoComplete="name" maxLength={80} required className={fieldClass} {...aria('name')} />
          </Field>
          <Field id="phone" label="شماره موبایل" error={err.phone} required>
            <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" maxLength={16} required placeholder="09xx xxx xxxx" className={cn(fieldClass, 'text-right')} {...aria('phone')} />
          </Field>
          <Field id="email" label="ایمیل" error={err.email}>
            <input id="email" name="email" type="email" dir="ltr" autoComplete="email" maxLength={120} className={cn(fieldClass, 'text-right')} {...aria('email')} />
          </Field>
          <Field id="age" label="سن فراگیر" error={err.age}>
            <input id="age" name="age" inputMode="numeric" maxLength={2} className={fieldClass} {...aria('age')} />
          </Field>
        </div>
        <div className="flex flex-col gap-3">
          <span id="role-label" className="text-sm font-medium text-foreground">
            ثبت‌نام به‌عنوان<span className="text-destructive"> *</span>
          </span>
          <div role="radiogroup" aria-labelledby="role-label" className="flex flex-wrap gap-2">
            {roles.map((r, i) => (
              <label key={r} className="cursor-pointer">
                <input type="radio" name="role" value={r} defaultChecked={i === 0} className="peer sr-only" />
                <span className="block rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-4 peer-focus-visible:ring-ring/30">
                  {r}
                </span>
              </label>
            ))}
          </div>
          {err.role && <p className="text-xs text-destructive">{err.role}</p>}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-5 border-t border-border pt-8">
        <legend className="mb-5 flex items-center gap-3 text-lg font-bold text-foreground">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">{toPersianDigits(2)}</span>
          انتخاب برنامه
        </legend>
        <div role="radiogroup" aria-label="برنامه آموزشی" aria-describedby={err.program ? 'program-error' : undefined} className="grid gap-3 sm:grid-cols-2">
          {programs.map((p) => (
            <label key={p.slug} className="cursor-pointer">
              <input type="radio" name="program" value={p.slug} defaultChecked={p.slug === defaultProgram} className="peer sr-only" />
              <span className="flex items-center gap-3 rounded-2xl border border-border p-3 transition-all peer-checked:border-primary peer-checked:bg-secondary peer-checked:shadow-md peer-focus-visible:ring-4 peer-focus-visible:ring-ring/30 hover:border-primary/40">
                <img src={p.image || '/placeholder.svg'} alt="" aria-hidden="true" className="size-12 shrink-0 rounded-xl object-cover" />
                <span className="flex flex-col">
                  <span className="text-sm font-bold text-foreground">{p.title}</span>
                  <span className="text-xs text-muted-foreground">{p.category}</span>
                </span>
              </span>
            </label>
          ))}
        </div>
        {err.program && <p id="program-error" className="text-xs text-destructive">{err.program}</p>}
        <Field id="note" label="توضیحات تکمیلی" error={err.note}>
          <textarea id="note" name="note" rows={4} maxLength={1000} placeholder="زمان‌های مناسب، سطح فعلی یا هر نکته‌ای که لازم است بدانیم..." className={cn(fieldClass, 'resize-none leading-relaxed')} {...aria('note')} />
        </Field>
      </fieldset>

      <div className="flex flex-col gap-6 border-t border-border pt-8">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" name="agree" className="mt-1 size-4 accent-[var(--primary)]" aria-invalid={!!err.agree} />
          <span>
            {'با '}
            <Link href="/terms" className="font-semibold text-primary underline-offset-4 hover:underline">شرایط استفاده</Link>
            {' و '}
            <Link href="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">سیاست حریم خصوصی</Link>
            {' مرکز موتافل هابم.'}
          </span>
        </label>
        {err.agree && <p className="-mt-4 text-xs text-destructive">{err.agree}</p>}
        <button type="submit" disabled={pending} className={buttonClass('primary', 'self-start px-8 disabled:opacity-60')}>
          {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <GraduationCap aria-hidden="true" />}
          {pending ? 'در حال ثبت...' : 'ثبت درخواست'}
        </button>
      </div>
    </form>
  )
}
