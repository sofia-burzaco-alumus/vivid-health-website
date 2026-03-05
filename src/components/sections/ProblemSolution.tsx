"use client";

import MotionWrapper from "@/components/motion/MotionWrapper";
import Badge from "@/components/ui/Badge";
import {
  PhoneOff,
  Clock,
  UserX,
  Headphones,
  ClipboardList,
  BarChart3,
} from "lucide-react";

const problems = [
  {
    icon: PhoneOff,
    title: "Manual outbound calling at scale",
    description:
      "Staff spend hours dialing through aging reports with low contact rates.",
  },
  {
    icon: Clock,
    title: "Missed revenue from untimely follow-up",
    description:
      "Delayed collections and scheduling gaps cost organizations thousands daily.",
  },
  {
    icon: UserX,
    title: "Staff burnout on repetitive tasks",
    description:
      "Skilled employees waste time on robotic work instead of high-value care.",
  },
];

const solutions = [
  {
    icon: Headphones,
    title: "Outbound & inbound call automation",
    description:
      "AI agents handle high-volume calls with optimized scripts and real-time logging.",
  },
  {
    icon: ClipboardList,
    title: "Structured task handoffs for your team",
    description:
      "Employees only see cases that require human judgment — no noise, no busywork.",
  },
  {
    icon: BarChart3,
    title: "Full visibility via dashboards",
    description:
      "Transcripts, summaries, and performance metrics for every call, every day.",
  },
];

export default function ProblemSolution() {
  return (
    <section className="py-16 md:py-20 lg:py-24" aria-label="Problem and solution">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-0 lg:grid-cols-2">
          {/* Problem Side */}
          <div className="rounded-t-2xl bg-gray-900 p-8 text-white md:p-12 lg:rounded-l-2xl lg:rounded-tr-none">
            <MotionWrapper direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-body font-medium uppercase tracking-wider bg-white/15 text-white">
                The Problem
              </span>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
                Your team is buried in calls they shouldn&apos;t be making.
              </h2>
              <div className="mt-8 space-y-6">
                {problems.map((item, i) => (
                  <MotionWrapper key={item.title} delay={i * 0.08}>
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <item.icon className="h-5 w-5 text-teal-200" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[15px] text-gray-400 font-body leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </MotionWrapper>
          </div>

          {/* Solution Side */}
          <div className="rounded-b-2xl bg-teal-50 p-8 md:p-12 lg:rounded-r-2xl lg:rounded-bl-none">
            <MotionWrapper direction="right">
              <Badge>Our Approach</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
                AI handles the friction. Humans handle the decisions.
              </h2>
              <div className="mt-8 space-y-6">
                {solutions.map((item, i) => (
                  <MotionWrapper key={item.title} delay={i * 0.08}>
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-teal-700">
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[15px] text-gray-600 font-body leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
