import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { ProgramsPreview } from '@/components/home/programs-preview'
import { WhyUs } from '@/components/home/why-us'
import { Stats } from '@/components/home/stats'
import { News } from '@/components/home/news'
import { CallToAction } from '@/components/site/cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ProgramsPreview />
      <WhyUs />
      <Stats />
      <News />
      <CallToAction />
    </>
  )
}
