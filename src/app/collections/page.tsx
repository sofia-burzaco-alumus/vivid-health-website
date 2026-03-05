import type { Metadata } from "next";
import CollectionsContent from "./CollectionsContent";
import { BreadcrumbSchema, FAQSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Collections — AI Voice Agents for Healthcare Revenue Cycle",
  description:
    "Automate outbound collection calls with AI voice agents. Reduce manual dialing, accelerate aging report follow-up, and let your team focus on cases that need human judgment.",
};

const faqItems = [
  {
    question: "How do AI voice agents handle healthcare collections?",
    answer:
      "AI voice agents ingest your aging reports, prioritize accounts by type and urgency, and make outbound calls using compliant, optimized scripts. Every call outcome is logged and classified. Cases requiring human judgment are surfaced as structured tasks for your billing team.",
  },
  {
    question: "Is the system HIPAA compliant?",
    answer:
      "Yes. Vivid Health's infrastructure is fully HIPAA compliant. All calls are encrypted, transcribed securely, and stored in compliance with healthcare data regulations.",
  },
  {
    question: "What types of collection calls can AI agents handle?",
    answer:
      "AI agents handle private pay calls, insurance follow-up calls, and copay calls. They manage common scenarios including payment commitments, callback scheduling, voicemail delivery, and dispute identification.",
  },
];

export default function CollectionsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Collections", href: "/collections" },
        ]}
      />
      <FAQSchema questions={faqItems} />
      <CollectionsContent />
    </>
  );
}
