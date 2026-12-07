import React from "react";
import PolicySections, { type PolicySection } from "@/components/ui/policySections";

const sections: PolicySection[] = [
  {
    title: "1. Acceptance of the Terms",
    clauses: [
      { num: "1.1", text: "By registering for the Course offered by DGO, either through online platforms or in-person enrollment, you acknowledge that you have read, understood, and agreed to be bound by these Terms in full." },
      { num: "1.2", text: "Enrolment to the Course is subject to availability and is not guaranteed until explicitly confirmed by us as per the Terms herein. We reserve the right to accept or reject any application for enrolment at our sole discretion." },
    ],
  },
  {
    title: "2. Nature and Scope of the Course",
    clauses: [
      { num: "2.1", text: "The Course is intended and offered solely for educational and informational purposes relating to virtual and forex trading (the “Subject”), and does not constitute any kind of professional, financial, legal or investment advice, and/or solicitation to trade." },
      { num: "2.2", text: "DGO makes no warranties or representations as to the accuracy, completeness, or usefulness of the Course. You agree that any trading or investment decisions are made independently at your sole risk." },
      { num: "2.3", text: "DGO shall not be liable for any losses, financial or otherwise, arising out of or in connection with the Course content or actions taken based on it." },
    ],
  },
  {
    title: "3. Course Materials and Intellectual Property",
    clauses: [
      { num: "3.1", text: "All Course content, including but not limited to logos, trademarks, trade names, copyrights, and any videos, presentations, slides, written materials, images, and lectures (collectively, the “Course Content”) shall be the exclusive property of DGO. All intellectual property rights over the Course Content are hereby reserved by DGO." },
      { num: "3.2", text: "Upon enrolment, you are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Course Content solely for purposes relating to the Subject as agreed herein." },
      { num: "3.3", text: "Any form of unauthorized storage, reproduction, distribution, modification, public display, or commercial use of any Course Content is strictly prohibited and may result in immediate legal action, including claiming injunctive relief or damages and further termination of enrolment of the Student." },
    ],
  },
  {
    title: "4. Course Fees and Payment",
    clauses: [
      { num: "4.1", text: "All Course fees must be paid in full prior to commencement, unless otherwise agreed in writing by DGO. Any instalment or deferred payment arrangements must be strictly adhered to as mutually agreed." },
      { num: "4.2", text: "Any fees paid are non-refundable and non-transferable under any circumstances, including withdrawal, termination, dissatisfaction, or partial completion." },
      {
        num: "4.3",
        text: "Enrolment shall be deemed complete only upon:",
        items: [
          "Submission of completed registration documents,",
          "Payment and receipt of fees as agreed, and",
          "Issuance of official confirmation from DGO via email or written notice.",
        ],
      },
      { num: "4.4", text: "DGO reserves the right to withhold services or disqualify any Student for reasons including, but not limited to any payment failure, misrepresentation, false information, and/or breach of any Terms herein." },
      {
        num: "4.5",
        text: (
          <>
            Kindly refer to our <a href="/payment-refund-policy">Payment and Refund Policy</a> for further details.
          </>
        ),
      },
    ],
  },
  {
    title: "5. Code of Conduct",
    clauses: [
      {
        num: "5.1",
        text: "Students must at all times:",
        items: [
          "Conduct themselves in a respectful and professional manner, as ordinarily expected from a student;",
          "Abide by all rules, regulations, and policies communicated during the Course.",
        ],
      },
      {
        num: "5.2",
        text: "DGO reserves the right to suspend or expel any Student, without refund or notice, for any:",
        items: [
          "Disruptive, harassing, abusive, or unethical conduct or behavior;",
          "Misuse or unauthorized sharing of Course Content;",
          "Academic dishonesty or fraudulent activity.",
        ],
      },
    ],
  },
  {
    title: "6. Disclaimers and Limitation of Liability",
    clauses: [
      { num: "6.1", text: "Trading in financial markets involves substantial risk. You acknowledge and accept that any past performance is not indicative of future results." },
      {
        num: "6.2",
        text: "Up to the extent provided by law, DGO and/or its Affiliates shall not be liable for any:",
        items: [
          "Direct, indirect, incidental, special, or consequential damages;",
          "Loss of profits, capital, data, or goodwill;",
          "Technical failures, internet disruptions, or platform outages;",
          "Any other damages resulting from your decision to take part in or conduct any form of trading or related activity during or after the term of the Course.",
        ],
      },
      { num: "6.3", text: "You agree to indemnify, defend and hold harmless DGO and its Affiliates from any claims, damages, expenses or liabilities arising from the breach of these Terms, any trading activity or your conduct during or after the term of the Course." },
    ],
  },
  {
    title: "7. Data Protection and Privacy",
    clauses: [
      { num: "7.1", text: "You agree to provide accurate, current, and complete information for the registration and during the term of this Course." },
      { num: "7.2", text: "Your personal data shall be collected, stored and processed in accordance with applicable data protection laws of the UAE." },
      { num: "7.3", text: "DGO shall not share your information with any third parties except as required by law." },
    ],
  },
  {
    title: "8. Amendments/Modifications",
    clauses: [
      {
        num: "8.1",
        text: "DGO reserves the right, at its sole discretion, to:",
        items: [
          "Amend, revise, or update these Terms;",
          "Modify Course structure, content, fees, or instructors;",
          "Suspend or discontinue the Course in whole or in part.",
        ],
      },
      { num: "8.2", text: "Any amendments or modifications to the Terms shall be publicly posted and displayed on DGO’s website. Continued participation or attendance in the Course after any such amendment constitutes acceptance of the revised Terms." },
    ],
  },
  {
    title: "9. Term and Termination",
    clauses: [
      { num: "9.1", text: "These Terms shall come into effect from the date of your enrolment in the Course, as confirmed in writing by DGO, or the date of your signing/acceptance of the terms, whichever is earlier (“Effective Date”), and shall remain in force until the completion of the Course, unless earlier terminated in accordance with the provisions herein." },
      {
        num: "9.2",
        text: "Upon termination for any reason:",
        items: [
          "The Student’s access to the Course Content, platforms, and any materials shall cease immediately;",
          "The Student shall immediately cease all use of the Course Content and return, delete or destroy any copies in their possession;",
          "Termination shall be without prejudice to any accrued rights, remedies, or obligations of DGO under these Terms, including its right to seek damages, enforce indemnities, or pursue any other remedies available under law.",
        ],
      },
    ],
  },
  {
    title: "10. Severability",
    clauses: [
      { num: "10.1", text: "If any provision of these Terms is found to be invalid, void, or unenforceable under applicable law, such provision shall be severed without affecting the validity of the remaining Terms, which shall remain in full force and effect." },
    ],
  },
  {
    title: "11. Governing Law and Dispute Resolution",
    clauses: [
      { num: "11.1", text: "These Terms shall be governed by and construed in accordance with the applicable Federal laws of the United Arab Emirates and local laws of Emirate of Dubai." },
      { num: "11.2", text: "Any disputes arising from or relating to these Terms shall be first resolved amicably through mutual negotiations. In case of failure to settle the dispute within thirty days of initiating such negotiation, the matter shall be exclusively submitted to the Courts of the Emirate of Dubai." },
    ],
  },
  {
    title: "12. Acknowledgement and Acceptance",
    clauses: [
      { num: "12.1", text: "By registering or submitting your registration form electronically, you confirm that you have read, understood, and agreed to these Terms in full and that you agree to be legally bound by these Terms." },
    ],
  },
];

const TermsAndCondition: React.FC = () => (
  <PolicySections
    heading="Terms and Conditions"
    intro={[
      "The Terms and Conditions (“Terms”) agreed herein govern the participation of the student (“you” or “Student”) in any forex trading course or related course (“Course”) offered by DGO Academy (\"DGO\", “we”, or “us”), an educational initiative providing instructional courses in forex trading and related subjects.",
    ]}
    sections={sections}
  />
);

export default TermsAndCondition;
