"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import CounterAnimation from "@/components/motion/CounterAnimation";
import MotionWrapper from "@/components/motion/MotionWrapper";

const metrics = [
  {
    target: 70,
    suffix: "%",
    label: "Reduction in manual outbound calls",
    prefix: "Up to ",
  },
  {
    target: 2,
    suffix: "x",
    label: "Faster aging report follow-up cycles",
  },
  {
    target: 100,
    suffix: "%",
    label: "Of calls transcribed, categorized, and visible",
  },
];

export default function Metrics() {
  return (
    <SectionWrapper background="dark" ariaLabel="Performance metrics">
      <MotionWrapper>
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl lg:text-[44px]">
            Measurable impact from day one
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400 font-body">
            What our clients gain when AI handles the volume.
          </p>
        </div>
      </MotionWrapper>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {metrics.map((metric, i) => (
          <MotionWrapper key={metric.label} delay={i * 0.1}>
            <div className="text-center">
              <CounterAnimation
                target={metric.target}
                suffix={metric.suffix}
                prefix={metric.prefix}
                className="font-heading text-5xl font-bold text-success md:text-6xl"
              />
              <p className="mt-3 text-[15px] text-gray-400 font-body leading-relaxed">
                {metric.label}
              </p>
            </div>
          </MotionWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
