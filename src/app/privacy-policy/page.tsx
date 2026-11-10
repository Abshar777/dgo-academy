import AboutUs from '@/components/page-sections/aboutUs';
import OurApproach from '@/components/page-sections/approch';
import Awards from '@/components/page-sections/awwards';
import Disclaimer from '@/components/page-sections/disclaimer';
import OurFaqs from '@/components/page-sections/faq';
import OurInnovation from '@/components/page-sections/innovation';
import Privacypolicy from '@/components/page-sections/privacypolicy';
import OurScrollingTicker from '@/components/page-sections/scrollingTicker';
import OurTeam from '@/components/page-sections/teame';
import TermsAndCondition from '@/components/page-sections/terms&condition';
import OurTestimonials from '@/components/page-sections/testimonials';
import WhyChooseDelta from '@/components/page-sections/whyChooseUs';
import PageHeader from '@/components/ui/pageHeader';
import { Metadata } from 'next';
import React from 'react'



export const metadata: Metadata = {
    title: "Privacy Policy | DGO Academy",
    description: "At DGO Academy, we are a team of passionate financial educators and market professionals committed to helping individuals and professionals excel in the world of trading. From mastering charts to launching your own brokerage, our academy is your one-stop destination to learn, practice, and grow.",
    keywords: [
      "trading academy dubai",
      "trading academy dubai",
      "best trading academy dubai",
      "best trading academy dubai",
      "best trading academy dubai",
      "best trading academy dubai",
      "DGO Academy",
      "DGO Academy",
      "DGO Academy",
      "DGO Academy bangalore",
      "DGO Academy bangalore",
      "DGO Academy bangalore",
    ],
    openGraph: {
      title: "Privacy Policy | DGO Academy",
      description: "At DGO Academy, we are a team of passionate financial educators and market professionals committed to helping individuals and professionals excel in the world of trading. From mastering charts to launching your own brokerage, our academy is your one-stop destination to learn, practice, and grow.",
      images: ["/our/logo.png"],
      
    },
  };

const page = () => {
  return (
    <>
      <PageHeader title="Privacy Policy" breadcrumb="Privacy Policy" />
      <OurScrollingTicker/>
      <Privacypolicy/>
    </>
  )
}

export default page
