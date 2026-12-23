import type { Metadata } from 'next'
import { PageHero } from '@/components/site/primitives'
import { NewsExplorer } from '@/components/news/news-explorer'
import { CallToAction } from '@/components/site/cta'

export const metadata: Metadata = {
  title: 'اخبار و اطلاعیه‌ها',
  description: 'آخرین اخبار، اطلاعیه‌ها و برنامه‌های جدید مرکز آموزشی تافل هاب.',
}

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="اخبار و اطلاعیه‌ها"
        title="آنچه در تافل هاب می‌گذرد"
        description="رویدادها، زمان‌بندی ثبت‌نام‌ها، افتخارات فراگیران و معرفی برنامه‌های تازه؛ همه در یک‌جا."
        image="/images/gallery-event.png"
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <NewsExplorer />
        </div>
      </section>
      <CallToAction />
    </>
  )
}
