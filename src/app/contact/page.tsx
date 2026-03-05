import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Book a Demo — See Vivid Health in Action",
  description:
    "Schedule a 30-minute walkthrough of how our AI voice agents can fit into your healthcare operations. HIPAA-compliant, no commitment required.",
};

export default function ContactPage() {
  return <ContactContent />;
}
