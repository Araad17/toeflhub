import type { Metadata } from 'next'
import { CalendarCheck, Headphones, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/site/primitives'
import { RegisterForm } from '@/components/register/register-form'
import { programs, site } from '@/lib/data'

export const metadata: Metadata = {
  title: 'ثبت‌نام آنلاین',
  description: 'ثبت‌نام آنلاین در برنامه‌ها و دوره‌های مرکز آموزشی تافل هاب.',
}

const perks = [
  { icon: CalendarCheck, title: 'تماس در ۲۴ ساعت', text: 'کارشناس ما برای تکمیل مراحل با شما تماس می‌گیرد.' },
  { icon: Headphones, title: 'مشاوره رایگان', text: 'پیش از پرداخت، جلسه مشاوره و تعیین سطح رایگان دارید.' },
  { icon: ShieldCheck, title: 'حفظ اطلاعات', text: 'اطلاعات شما فقط برای فرایند ثبت‌نام استفاده می‌شود.' },
]

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ program?: string }> }) {
  const { program } = await searchParams
  const defaultProgram = programs.some((p) => p.slug === program) ? program : undefined

  return (
    <>
      <PageHero
        eyebrow="ثبت‌نام آنلاین"
        title="اولین قدم را همین حالا بردارید"
        description="فرم زیر را تکمیل کنید؛ ثبت درخواست هیچ تعهد مالی ایجاد نمی‌کند و پس از مشاوره، مسیر مناسب شما را با هم انتخاب می‌کنیم."
        image="/images/gallery-classroom.png"
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_20rem]">
          <RegisterForm defaultProgram={defaultProgram} />
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            {perks.map((p) => (
              <div key={p.title} className="flex gap-4 rounded-3xl border border-border bg-card p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <p.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-bold text-foreground">{p.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </div>
            ))}
            <div className="rounded-3xl bg-primary p-6 text-primary-foreground">
              <p className="text-sm text-primary-foreground/75">ترجیح می‌دهید تلفنی ثبت‌نام کنید؟</p>
              <a href={`tel:${site.phoneHref[0]}`} className="mt-2 block text-2xl font-black text-accent" dir="ltr">
                {site.phone[0]}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
