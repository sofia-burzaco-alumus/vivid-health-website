"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { DollarSign, CalendarCheck } from "lucide-react";

const products = [
  {
    icon: DollarSign,
    title: "Collections",
    accent: "magenta" as const,
    badgeVariant: "magenta" as const,
    description:
      "AI agents call patients and payers based on aging reports. Your team only works cases that need human intervention.",
    href: "/collections",
    ctaLabel: "Learn more about Collections",
    features: [
      "Private pay, insurance & copay calls",
      "Structured task handoffs",
      "Full call transcripts & summaries",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Enrollment & Scheduling",
    accent: "teal" as const,
    badgeVariant: "teal" as const,
    description:
      "Custom AI agents call referral sources and patients to fill schedules and close care gaps — designed and optimized for your org.",
    href: "/enrollment",
    ctaLabel: "Learn more about Enrollment",
    features: [
      "Referral source outreach",
      "Patient scheduling & reminders",
      "Inbound call handling",
    ],
  },
];

export default function ProductsOverview() {
  return (
    <SectionWrapper background="light" ariaLabel="Our products">
      <div className="text-center">
        <MotionWrapper>
          <Badge>Products</Badge>
          <h2 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl lg:text-[44px]">
            Two solutions. One operational advantage.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 font-body">
            Purpose-built AI voice agents for the two highest-impact areas in
            healthcare operations.
          </p>
        </MotionWrapper>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {products.map((product, i) => (
          <MotionWrapper key={product.title} delay={i * 0.12}>
            <Card
              accentColor={product.accent}
              href={product.href}
              className="h-full p-8"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${
                    product.accent === "magenta"
                      ? "bg-magenta-600"
                      : "bg-teal-700"
                  }`}
                >
                  <product.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <Badge variant={product.badgeVariant}>{product.title}</Badge>
                </div>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-gray-900">
                {product.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-600 font-body">
                {product.description}
              </p>
              <ul className="mt-5 space-y-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-gray-600 font-body"
                  >
                    <span
                      className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                        product.accent === "magenta"
                          ? "bg-magenta-600"
                          : "bg-teal-700"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button variant="ghost" href={product.href} ariaLabel={product.ctaLabel}>
                  Learn more
                </Button>
              </div>
            </Card>
          </MotionWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
