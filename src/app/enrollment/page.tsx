import type { Metadata } from "next";
import EnrollmentContent from "./EnrollmentContent";
import { BreadcrumbSchema, FAQSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Enrollment & Scheduling — AI Agents That Grow Patient Volume",
  description:
    "Custom AI voice agents that call referral sources, schedule patients, and handle inbound scheduling. Designed, iterated, and optimized for your organization.",
};

const faqItems = [
  {
    question: "How do AI agents help with patient enrollment?",
    answer:
      "AI voice agents call referral sources to convert incoming leads into enrolled patients. They respond to referrals within minutes instead of days, gather patient information, and initiate the enrollment process while your intake team focuses on active admissions.",
  },
  {
    question: "Can AI agents schedule Annual Wellness Visits?",
    answer:
      "Yes. AI agents systematically work through your patient panel, identifying eligible patients and calling them to schedule recommended visits including Annual Wellness Visits, chronic care check-ins, and follow-up appointments.",
  },
  {
    question: "Is this a self-serve software tool?",
    answer:
      "No. Vivid Health is a fully managed AI service. We design, deploy, and continuously optimize custom agents for your organization. You get outcomes, not software to figure out.",
  },
];

export default function EnrollmentPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Enrollment & Scheduling", href: "/enrollment" },
        ]}
      />
      <FAQSchema questions={faqItems} />
      <EnrollmentContent />
    </>
  );
}
