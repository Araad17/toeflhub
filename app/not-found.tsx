import { ArrowLeft, Home } from 'lucide-react'
import { LinkButton } from '@/components/site/primitives'
import { navLinks } from '@/lib/data'
import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-28 pb-20">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 text-center">
        <p className="text-8xl font-black text-primary md:text-9xl" aria-hidden="true">
          ۴<span className="text-accent">۰</span>۴
        </p>
        <h1 className="text-3xl font-extrabold text-balance text-foreground md:text-4xl">این صفحه پیدا نشد</h1>
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
          ممکن است آدرس را اشتباه وارد کرده باشید یا صفحه منتقل شده باشد. از لینک‌های زیر برای ادامه مسیر استفاده کنید.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <LinkButton href="/">
            <Home aria-hidden="true" />
            صفحه خانه
          </LinkButton>
          <LinkButton href="/programs" variant="outline">
            مشاهده برنامه‌ها
            <ArrowLeft aria-hidden="true" />
          </LinkButton>
        </div>
        <nav aria-label="پیوندهای مفید" className="mt-6 border-t border-border pt-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {navLinks.slice(1).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
