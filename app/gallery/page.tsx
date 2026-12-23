import type { Metadata } from 'next'
import { PageHero } from '@/components/site/primitives'
import { GalleryGrid } from '@/components/gallery/gallery-grid'
import { CallToAction } from '@/components/site/cta'

export const metadata: Metadata = {
  title: 'گالری تصاویر',
  description: 'تصاویر محیط آموزشی، کلاس‌ها، کارگاه‌ها و رویدادهای مرکز آموزشی تافل هاب.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="گالری تصاویر"
        title="نگاهی به زندگی روزمره در تافل هاب"
        description="کلاس‌ها، کارگاه‌ها، رویدادها و فضاهایی که هر روز در آن یاد می‌گیریم و می‌سازیم."
        image="/images/gallery-library.png"
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <GalleryGrid />
        </div>
      </section>
      <CallToAction />
    </>
  )
}
