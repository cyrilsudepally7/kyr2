import { Hero } from '@/components/home/Hero'
import { ProblemStatement } from '@/components/home/ProblemStatement'
import { KYRSystem } from '@/components/home/KYRSystem'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { PortfolioPreview } from '@/components/home/PortfolioPreview'
import { Process } from '@/components/home/Process'
import { FinalCTA } from '@/components/home/FinalCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemStatement />
      <KYRSystem />
      <ServicesPreview />
      <PortfolioPreview />
      <Process />
      <FinalCTA />
    </>
  )
}
