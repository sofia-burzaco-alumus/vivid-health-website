"use client";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import SectionWrapper from "@/components/ui/SectionWrapper";
import CTABanner from "@/components/sections/CTABanner";
import MotionWrapper from "@/components/motion/MotionWrapper";
import CounterAnimation from "@/components/motion/CounterAnimation";
import { siteConfig } from "@/lib/constants";
import {
  Shield,
  FileText,
  Phone,
  MessageSquare,
  ClipboardList,
  Users,
  TrendingUp,
  Clock,
  BarChart3,
  CheckCircle2,
  XCircle,
  Headphones,
  DollarSign,
} from "lucide-react";

const beforeAfter = {
  before: [
    { icon: XCircle, text: "Staff manually dial hundreds of numbers daily" },
    { icon: XCircle, text: "Low contact rates, repeated callbacks" },
    { icon: XCircle, text: "No visibility into call outcomes" },
    { icon: XCircle, text: "Skilled employees stuck on repetitive scripts" },
  ],
  after: [
    { icon: CheckCircle2, text: "AI handles high-volume outbound calls 24/7" },
    { icon: CheckCircle2, text: "Smart prioritization by aging bucket" },
    { icon: CheckCircle2, text: "Every call transcribed, logged, categorized" },
    { icon: CheckCircle2, text: "Staff only work escalated, human-required cases" },
  ],
};

const workflowSteps = [
  {
    icon: FileText,
    title: "Aging report ingested",
    description: "Your aging report is uploaded and parsed. Accounts are categorized by type: private pay, insurance, copay.",
  },
  {
    icon: TrendingUp,
    title: "AI agent prioritizes and calls",
    description: "Accounts are ranked by collectibility and urgency. The AI agent begins outbound calls using optimized, compliant scripts.",
  },
  {
    icon: MessageSquare,
    title: "Conversations follow optimized scripts",
    description: "Each call follows scripts refined through iteration. The AI handles common responses, objections, and payment commitments.",
  },
  {
    icon: ClipboardList,
    title: "Outcomes logged and classified",
    description: "Every call outcome is categorized: payment committed, dispute filed, callback needed, voicemail left, wrong number.",
  },
  {
    icon: Users,
    title: "Structured tasks created for staff",
    description: "Only cases requiring human judgment become tasks for your team. Disputes, complex negotiations, escalations.",
  },
];

const dashboardMetrics = [
  { label: "Calls completed today", value: "247" },
  { label: "Contact rate", value: "68%" },
  { label: "Payments committed", value: "$14,200" },
  { label: "Tasks created for staff", value: "34" },
  { label: "Avg. call duration", value: "2m 12s" },
  { label: "Voicemails left", value: "89" },
];

export default function CollectionsContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-magenta-100 pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <MotionWrapper>
              <Badge variant="magenta">Collections</Badge>
              <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.1] text-gray-900 md:text-5xl lg:text-[56px]">
                Collect faster.{" "}
                <span className="text-magenta-600">Call less.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 font-body">
                Vivid deploys AI voice agents to work through your aging reports
                — private pay, insurance, copay — so staff only handle
                escalated cases that require human expertise.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href={siteConfig.bookDemoUrl} variant="primary">
                  Book a Demo
                </Button>
                <div className="flex items-center gap-2 text-sm text-gray-600 font-body">
                  <Shield className="h-5 w-5 text-magenta-600" />
                  <span>HIPAA Compliant</span>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <SectionWrapper ariaLabel="The collections problem">
        <div className="max-w-3xl mx-auto text-center">
          <MotionWrapper>
            <Badge variant="magenta">The Problem</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Your AR team is underwater.
            </h2>
            <p className="mt-5 text-lg text-gray-600 font-body leading-relaxed">
              Aging reports with hundreds of untouched lines. Manual dialing all
              day. Low contact rates. Repetitive scripts. Staff turnover from
              burnout. Revenue slipping through the cracks — not because your
              team isn&apos;t working hard, but because the volume is simply
              unmanageable.
            </p>
          </MotionWrapper>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Phone, stat: "300+", label: "Calls needed daily per facility" },
            { icon: Clock, stat: "4.2 hrs", label: "Average time spent dialing" },
            { icon: Users, stat: "35%", label: "Staff turnover in billing roles" },
            { icon: DollarSign, stat: "$47K", label: "Average revenue left on aging reports" },
          ].map((item, i) => (
            <MotionWrapper key={item.label} delay={i * 0.08}>
              <div className="rounded-xl border border-gray-100 bg-white p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-100">
                  <item.icon className="h-6 w-6 text-magenta-600" />
                </div>
                <p className="mt-4 font-heading text-2xl font-bold text-gray-900">{item.stat}</p>
                <p className="mt-1 text-sm text-gray-600 font-body">{item.label}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </SectionWrapper>

      {/* Before / After */}
      <SectionWrapper background="light" ariaLabel="Before and after comparison">
        <div className="text-center">
          <MotionWrapper>
            <Badge variant="magenta">The Transformation</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              From overwhelmed to optimized
            </h2>
          </MotionWrapper>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <MotionWrapper direction="left">
            <div className="rounded-2xl bg-white p-8 border border-gray-100">
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-6">
                Before Vivid Health
              </h3>
              <div className="space-y-4">
                {beforeAfter.before.map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <item.icon className="h-5 w-5 flex-shrink-0 text-error mt-0.5" />
                    <p className="text-[15px] text-gray-600 font-body">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionWrapper>

          <MotionWrapper direction="right">
            <div className="rounded-2xl bg-white p-8 border-2 border-magenta-600">
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-6">
                After Vivid Health
              </h3>
              <div className="space-y-4">
                {beforeAfter.after.map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <item.icon className="h-5 w-5 flex-shrink-0 text-success mt-0.5" />
                    <p className="text-[15px] text-gray-600 font-body">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionWrapper>
        </div>
      </SectionWrapper>

      {/* How AI Calling Works */}
      <SectionWrapper ariaLabel="How AI calling works">
        <div className="text-center">
          <MotionWrapper>
            <Badge variant="magenta">How It Works</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              From aging report to actionable task
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-gray-600 font-body">
              A fully automated pipeline that turns raw data into completed calls and clear next steps.
            </p>
          </MotionWrapper>
        </div>

        <div className="mt-14 max-w-2xl mx-auto">
          {workflowSteps.map((step, i) => (
            <MotionWrapper key={step.title} delay={i * 0.08}>
              <div className="relative flex gap-6 pb-16 last:pb-0">
                {/* Vertical line */}
                {i < workflowSteps.length - 1 && (
                  <div className="absolute left-5 top-12 h-[calc(100%-40px)] w-px bg-magenta-100" />
                )}
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-magenta-600">
                  <step.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-gray-600 font-body leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </SectionWrapper>

      {/* Task Handoff */}
      <SectionWrapper background="light" ariaLabel="Task handoff workflow">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <MotionWrapper direction="left">
            <Badge variant="magenta">Task Handoff</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Your team only sees what needs them.
            </h2>
            <p className="mt-5 text-lg text-gray-600 font-body leading-relaxed">
              After every AI call, outcomes are classified automatically.
              Payment commitments are logged. Disputes are flagged. Complex
              cases become structured tasks for your billing team — with full
              context from the call transcript.
            </p>
            <p className="mt-4 text-lg text-gray-600 font-body leading-relaxed">
              Employees never waste time on calls that don&apos;t need them.
              They start their day with a prioritized task list, not a phone
              queue.
            </p>
          </MotionWrapper>

          <MotionWrapper direction="right">
            <div className="rounded-2xl bg-white p-8 shadow-md">
              <div className="space-y-3">
                {[
                  { status: "Resolved", label: "Payment committed — $340", color: "bg-success" },
                  { status: "Resolved", label: "Insurance verified — no balance", color: "bg-success" },
                  { status: "Task", label: "Dispute filed — needs review", color: "bg-magenta-600" },
                  { status: "Resolved", label: "Voicemail left — auto-retry in 48h", color: "bg-gray-400" },
                  { status: "Task", label: "Patient requests payment plan", color: "bg-magenta-600" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-lg bg-gray-100 px-4 py-3"
                  >
                    <span className={`h-2.5 w-2.5 flex-shrink-0 rounded-full ${item.color}`} />
                    <span className="text-sm font-body text-gray-600">{item.label}</span>
                    <span className={`ml-auto text-xs font-heading font-semibold ${
                      item.status === "Task" ? "text-magenta-600" : "text-success"
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-sm text-gray-600 font-body">
                <Headphones className="inline h-4 w-4 mr-1" />
                247 calls completed &middot; 34 tasks created for your team
              </p>
            </div>
          </MotionWrapper>
        </div>
      </SectionWrapper>

      {/* Dashboard */}
      <SectionWrapper ariaLabel="Dashboard and visibility">
        <div className="text-center">
          <MotionWrapper>
            <Badge variant="magenta">Visibility</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Everything tracked. Nothing hidden.
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-gray-600 font-body">
              Real-time dashboards show call volumes, contact rates, collection
              amounts, task completion, and productivity per agent vs. per employee.
            </p>
          </MotionWrapper>
        </div>

        <MotionWrapper delay={0.1}>
          <div className="mt-12 rounded-2xl bg-gray-900 p-8 md:p-10">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {dashboardMetrics.map((metric) => (
                <div key={metric.label} className="rounded-xl bg-white/10 p-5">
                  <p className="text-sm text-gray-400 font-body">{metric.label}</p>
                  <p className="mt-1 font-heading text-2xl font-bold text-white">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-gray-400 font-body">
              <BarChart3 className="h-4 w-4" />
              <span>Plus: full transcripts and summaries for every call</span>
            </div>
          </div>
        </MotionWrapper>
      </SectionWrapper>

      {/* ROI */}
      <SectionWrapper background="dark" ariaLabel="Return on investment">
        <MotionWrapper>
          <div className="text-center">
            <Badge variant="magenta">
              <span className="text-magenta-100">Operational Impact</span>
            </Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-4xl">
              The ROI of automated collections
            </h2>
          </div>
        </MotionWrapper>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {[
            { target: 70, suffix: "%", label: "Reduction in manual dialing time" },
            { target: 40, suffix: "%", label: "Faster AR turnover rate" },
            { target: 3, suffix: "x", label: "More accounts touched per day" },
          ].map((metric, i) => (
            <MotionWrapper key={metric.label} delay={i * 0.1}>
              <div className="text-center">
                <CounterAnimation
                  target={metric.target}
                  suffix={metric.suffix}
                  className="font-heading text-5xl font-bold text-success md:text-6xl"
                />
                <p className="mt-3 text-[15px] text-gray-400 font-body">{metric.label}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <CTABanner
        headline="See what your collections team could accomplish."
        subheadline="Let AI handle the phones. Let your team handle what matters."
      />
    </>
  );
}
