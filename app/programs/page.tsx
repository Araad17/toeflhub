import type { Metadata } from 'next'
import { PageHero } from '@/components/site/primitives'
import { ProgramsExplorer } from '@/components/programs/programs-explorer'
import { CallToAction } from '@/components/site/cta'

export const metadata: Metadata = {
  title: 'سیستم‌ها و برنامه‌ها',
  description: 'معرفی سامانه هوشمند آموزشی، دوره‌های مهارتی، برنامه‌های تحصیلی و خدمات مشاوره مرکز تافل هاب.',
}

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="سیستم‌ها و برنامه‌ها"
        title="هر آنچه برای رشد علمی و حرفه‌ای نیاز دارید"
        description="سیستم‌های جدید آموزشی و برنامه‌های تخصصی مرکز را بر اساس دسته‌بندی، وضعیت و مدت زمان مرور کنید."
        image="/images/program-lms.png"
      />
      <ProgramsExplorer />
      <CallToAction />
    </>
  )
}
