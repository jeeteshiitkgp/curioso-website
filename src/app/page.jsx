import Hero from '@/components/Hero'
import TrustStrip from '@/components/TrustStrip'
import ProblemStatement from '@/components/ProblemStatement'
import ExperienceTeaser from '@/components/ExperienceTeaser'
import SchoolProofSection from '@/components/SchoolProofSection'
import FeaturedLesson from '@/components/FeaturedLesson'
import FounderStory from '@/components/FounderStory'
import Courses from '@/components/Courses'

export const metadata = {
  title: {
    absolute: "STEM Lab, Math Lab & Unified Curriculum | Curioso",
  },
  description: "Hands-on STEM labs, classroom math labs, and an integrated unified curriculum for CBSE, ICSE, IB, and IGCSE schools in India. 80% lower cost.",
  alternates: {
    canonical: "https://www.curioso.school",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustStrip />
      <ProblemStatement />
      <ExperienceTeaser />
      <SchoolProofSection />
      <FeaturedLesson />
      <FounderStory />
      <Courses />
    </div>
  )
}
