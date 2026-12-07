import PaymentRefundPolicy from '@/components/page-sections/paymentRefundPolicy';
import OurScrollingTicker from '@/components/page-sections/scrollingTicker';
import PageHeader from '@/components/ui/pageHeader';
import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: "Payment & Refund Policy | DGO Academy",
  description: "Payment methods, instalment and BNPL terms, and the replacement-class remedy that apply to DGO Academy courses and services.",
  openGraph: {
    title: "Payment & Refund Policy | DGO Academy",
    description: "Payment methods, instalment and BNPL terms, and the replacement-class remedy that apply to DGO Academy courses and services.",
    images: ["/our/logo.png"],
  },
};

const page = () => {
  return (
    <>
      <PageHeader title="Payment & Refund Policy" breadcrumb="Payment & Refund Policy" />
      <OurScrollingTicker/>
      <PaymentRefundPolicy/>
    </>
  )
}

export default page
