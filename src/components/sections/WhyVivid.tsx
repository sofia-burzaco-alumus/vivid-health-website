"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import Badge from "@/components/ui/Badge";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { Settings, Building2, Users, FileSearch } from "lucide-react";

const differentiators = [
  {
    icon: Settings,
    title: "We operate, not just deploy",
    description:
      "We manage agent performance end-to-end. You get outcomes, not software to figure out.",
  },
  {
    icon: Building2,
    title: "Healthcare-native design",
    description:
      "Built for SNFs, clinics, and health systems. Not a generic AI tool repurposed for healthcare.",
  },
  {
    icon: Users,
    title: "Human-in-the-loop, always",
    description:
      "AI augments; it never replaces clinical judgment. Your team stays in control.",
  },
  {
    icon: FileSearch,
    title: "Full audit trail",
    description:
      "Every call recorded, transcribed, and summarized. Complete visibility for compliance.",
  },
];

export default function WhyVivid() {
  return (
    <SectionWrapper background="white" ariaLabel="Why choose Vivid Health">
      <div className="text-center">
        <MotionWrapper>
          <Badge>Why Vivid Health</Badge>
          <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl lg:text-[44px]">
            Infrastructure, not just another tool
          </h2>
        </MotionWrapper>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
        {differentiators.map((item, i) => (
          <MotionWrapper key={item.title} delay={i * 0.08}>
            <div className="rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
                <item.icon className="h-6 w-6 text-teal-700" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-600 font-body">
                {item.description}
              </p>
            </div>
          </MotionWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
