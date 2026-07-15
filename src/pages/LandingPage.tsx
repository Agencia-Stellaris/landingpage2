import { Hero } from '@/components/hero/Hero'
import { LeadSection } from '@/components/lead/LeadSection'
import { Process } from '@/components/sections/Process'
import { System360 } from '@/components/sections/System360'
import { WhyUs } from '@/components/sections/WhyUs'

/** Home: landing de campaña 360°. */
export default function LandingPage() {
  return (
    <>
      <Hero />
      <System360 />
      <WhyUs />
      <Process />
      <LeadSection />
    </>
  )
}
