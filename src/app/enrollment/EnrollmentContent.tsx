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
  UserPlus,
  CalendarCheck,
  PhoneIncoming,
  Search,
  Settings,
  Repeat,
  BarChart3,
  TrendingUp,
  Clock,
  Target,
  Activity,
  ArrowRight,
} from "lucide-react";

const agentTypes = [
  {
    icon: UserPlus,
    title: "Referral outreach",
    description:
      "AI agents call referral sources to convert incoming leads into enrolled patients. Fast follow-up before leads go cold.",
  },
  {
    icon: CalendarCheck,
    title: "Patient scheduling",
    description:
      "Proactive outreach to existing patient panels for recommended visits — Annual Wellness Visits, chronic care check-ins, follow-ups.",
  },
  {
    icon: PhoneIncoming,
    title: "Inbound call handling",
    description:
      "AI answers inbound scheduling calls, checks availability, and books appointments without putting patients on hold.",
  },
];

const processSteps = [
  {
    icon: Search,
    title: "Discovery",
    description: "We study your referral sources, patient panels, scheduling patterns, and operational bottlenecks.",
  },
  {
    icon: Settings,
    title: "Agent design",
    description: "Custom AI agents are built with scripts, logic trees, and scheduling rules tailored to your organization.",
  },
  {
    icon: Activity,
    title: "Deployment & monitoring",
    description: "Agents go live. We monitor every call, track outcomes, and flag anomalies in real time.",
  },
  {
    icon: Repeat,
    title: "Continuous iteration",
    description: "Scripts are refined weekly. Call strategies adjust based on performance data. Agents get better over time.",
  },
];

const metricsTracked = [
  { label: "Referral conversion rate", icon: Target },
  { label: "Appointments scheduled", icon: CalendarCheck },
  { label: "No-show reduction", icon: TrendingUp },
  { label: "Call volume & response time", icon: Clock },
  { label: "Patient panel coverage", icon: BarChart3 },
  { label: "Revenue per scheduled visit", icon: Activity },
];

export default function EnrollmentContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-teal-100 pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <MotionWrapper>
              <Badge variant="teal">Enrollment & Scheduling</Badge>
              <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.1] text-gray-900 md:text-5xl lg:text-[56px]">
                Fill every slot.{" "}
                <span className="text-teal-700">Reach every referral.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 font-body">
                Custom AI voice agents that call referral sources, schedule
                patients, and handle inbound scheduling — designed and
                optimized specifically for your organization.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href={siteConfig.bookDemoUrl} variant="primary">
                  Book a Demo
                </Button>
                <div className="flex items-center gap-2 text-sm text-gray-600 font-body">
                  <Shield className="h-5 w-5 text-teal-700" />
                  <span>Not DIY software — a fully managed AI service</span>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Referral Bottlenecks */}
      <SectionWrapper ariaLabel="Referral bottlenecks">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <MotionWrapper direction="left">
            <Badge variant="teal">The Problem</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Referrals come in. Follow-up doesn&apos;t.
            </h2>
            <p className="mt-5 text-lg text-gray-600 font-body leading-relaxed">
              Referral sources expect fast response. But intake teams are
              stretched thin — managing admissions, coordinating care, handling
              documentation. Referral leads go cold. Patients never get
              scheduled. Revenue walks out the door.
            </p>
            <p className="mt-4 text-lg text-gray-600 font-body leading-relaxed">
              Every day a referral sits without follow-up, the likelihood of
              conversion drops dramatically.
            </p>
          </MotionWrapper>

          <MotionWrapper direction="right">
            <div className="rounded-2xl bg-teal-100 p-8">
              <div className="space-y-4">
                {[
                  { stat: "48 hrs", label: "Average referral response time" },
                  { stat: "30%", label: "Referral leads lost to slow follow-up" },
                  { stat: "2-3x", label: "More referrals than staff can handle" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 rounded-xl bg-white p-5">
                    <p className="font-heading text-2xl font-bold text-teal-700">{item.stat}</p>
                    <p className="text-sm text-gray-600 font-body">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionWrapper>
        </div>
      </SectionWrapper>

      {/* Scheduling Gaps */}
      <SectionWrapper background="light" ariaLabel="Scheduling gaps and compliance">
        <div className="max-w-3xl mx-auto text-center">
          <MotionWrapper>
            <Badge variant="teal">The Opportunity</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Preventive visits aren&apos;t getting scheduled.
            </h2>
            <p className="mt-5 text-lg text-gray-600 font-body leading-relaxed">
              Annual Wellness Visits, chronic care check-ins, and recommended
              follow-ups sit in queues. This is lost revenue and poor care
              outcomes. Most organizations know these visits need to happen — they
              just don&apos;t have the staff to make the calls.
            </p>
          </MotionWrapper>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            {
              stat: "40%",
              label: "Of eligible patients miss Annual Wellness Visits",
              color: "text-teal-700",
            },
            {
              stat: "$200+",
              label: "Average revenue per completed AWV",
              color: "text-teal-700",
            },
            {
              stat: "0",
              label: "Additional staff needed with Vivid",
              color: "text-success",
            },
          ].map((item, i) => (
            <MotionWrapper key={item.label} delay={i * 0.08}>
              <div className="rounded-2xl bg-white p-8 text-center border border-gray-100">
                <p className={`font-heading text-4xl font-bold ${item.color}`}>{item.stat}</p>
                <p className="mt-3 text-sm text-gray-600 font-body">{item.label}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </SectionWrapper>

      {/* How Custom Agents Are Designed */}
      <SectionWrapper ariaLabel="How custom agents are designed">
        <div className="text-center">
          <MotionWrapper>
            <Badge variant="teal">Our Process</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              We don&apos;t give you a tool. We build you an agent.
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-lg text-gray-600 font-body">
              Every agent is custom-designed for your organization. This is an
              AI-enabled service, not DIY software.
            </p>
          </MotionWrapper>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <MotionWrapper key={step.title} delay={i * 0.08}>
              <div className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700">
                  <step.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] text-gray-600 font-body leading-relaxed">
                  {step.description}
                </p>
                {i < processSteps.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-7 hidden h-5 w-5 text-teal-700/30 lg:block" />
                )}
              </div>
            </MotionWrapper>
          ))}
        </div>
      </SectionWrapper>

      {/* What the Agents Do */}
      <SectionWrapper background="light" ariaLabel="What the agents do">
        <div className="text-center">
          <MotionWrapper>
            <Badge variant="teal">Agent Capabilities</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Three agents. One growth engine.
            </h2>
          </MotionWrapper>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {agentTypes.map((agent, i) => (
            <MotionWrapper key={agent.title} delay={i * 0.1}>
              <div className="rounded-2xl border-2 border-teal-100 bg-white p-8 transition-all duration-200 hover:border-teal-700 hover:shadow-lg hover:-translate-y-0.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700">
                  <agent.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold text-gray-900">
                  {agent.title}
                </h3>
                <p className="mt-3 text-[15px] text-gray-600 font-body leading-relaxed">
                  {agent.description}
                </p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </SectionWrapper>

      {/* Optimization Cycle */}
      <SectionWrapper ariaLabel="Optimization cycle">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <MotionWrapper direction="left">
            <Badge variant="teal">Continuous Improvement</Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Your agents get smarter every week.
            </h2>
            <p className="mt-5 text-lg text-gray-600 font-body leading-relaxed">
              Vivid monitors every call, refines scripts, adjusts call
              strategies, and reports outcomes weekly. This is what
              differentiates a managed AI service from &ldquo;set and
              forget&rdquo; tools.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Weekly script optimization based on call data",
                "A/B testing of conversation approaches",
                "Outcome reporting with actionable insights",
                "Direct line to your dedicated Vivid ops team",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-gray-600 font-body">
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-700" />
                  {item}
                </li>
              ))}
            </ul>
          </MotionWrapper>

          <MotionWrapper direction="right">
            <div className="rounded-2xl bg-teal-100 p-8">
              <div className="flex flex-col items-center gap-4">
                {["Analyze call data", "Refine scripts", "Adjust strategy", "Deploy updates", "Measure outcomes"].map(
                  (step, i) => (
                    <div key={step} className="w-full">
                      <div className="flex items-center gap-3 rounded-xl bg-white px-5 py-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-700 text-sm font-heading font-semibold text-white">
                          {i + 1}
                        </span>
                        <span className="font-body text-[15px] text-gray-900 font-medium">{step}</span>
                      </div>
                      {i < 4 && (
                        <div className="flex justify-center py-1">
                          <div className="h-4 w-px bg-teal-700/20" />
                        </div>
                      )}
                    </div>
                  )
                )}
                <div className="mt-2 text-sm text-teal-700 font-body font-medium">
                  <Repeat className="inline h-4 w-4 mr-1" />
                  Cycle repeats weekly
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </SectionWrapper>

      {/* Metrics Tracked */}
      <SectionWrapper background="dark" ariaLabel="Metrics we track">
        <MotionWrapper>
          <div className="text-center">
            <Badge variant="teal">
              <span className="text-teal-100">Metrics We Track</span>
            </Badge>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-4xl">
              Full visibility into enrollment performance
            </h2>
          </div>
        </MotionWrapper>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {metricsTracked.map((metric, i) => (
            <MotionWrapper key={metric.label} delay={i * 0.08}>
              <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5">
                <metric.icon className="h-6 w-6 flex-shrink-0 text-teal-100" />
                <span className="text-[15px] font-body text-gray-300">{metric.label}</span>
              </div>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={0.4}>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { target: 85, suffix: "%", label: "Referral response within 24 hours" },
              { target: 2, suffix: "x", label: "More appointments scheduled per week" },
              { target: 30, suffix: "%", label: "Increase in preventive visit compliance" },
            ].map((metric) => (
              <div key={metric.label} className="text-center">
                <CounterAnimation
                  target={metric.target}
                  suffix={metric.suffix}
                  className="font-heading text-5xl font-bold text-success md:text-6xl"
                />
                <p className="mt-3 text-[15px] text-gray-400 font-body">{metric.label}</p>
              </div>
            ))}
          </div>
        </MotionWrapper>
      </SectionWrapper>

      {/* CTA */}
      <CTABanner
        headline="Stop leaving patient volume on the table."
        subheadline="See how custom AI agents can fill your schedule and convert every referral."
      />
    </>
  );
}
