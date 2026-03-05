"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import Badge from "@/components/ui/Badge";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { Search, Headphones, ClipboardCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "We learn your workflow",
    description:
      "We study your aging reports, referral pipelines, or scheduling needs and design agents around your specific operations.",
  },
  {
    number: "02",
    icon: Headphones,
    title: "AI agents go to work",
    description:
      "Our voice agents make and receive calls, following scripts optimized through iteration. Every call is logged, transcribed, and categorized.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Your team takes over where it matters",
    description:
      "Structured tasks are handed off to staff for cases requiring human judgment. Dashboards track every metric.",
  },
];

export default function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works" background="white" ariaLabel="How it works">
      <div className="text-center">
        <MotionWrapper>
          <Badge>How It Works</Badge>
          <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl lg:text-[44px]">
            Three steps to operational clarity
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 font-body">
            We handle the complexity. You get the outcomes.
          </p>
        </MotionWrapper>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <MotionWrapper key={step.number} delay={i * 0.1}>
            <div className="relative rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
              <span className="font-heading text-5xl font-bold text-teal-100">
                {step.number}
              </span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700">
                <step.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-600 font-body">
                {step.description}
              </p>

              {/* Connector line (visible on md+, not on last) */}
              {i < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-teal-200 md:block" />
              )}
            </div>
          </MotionWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
