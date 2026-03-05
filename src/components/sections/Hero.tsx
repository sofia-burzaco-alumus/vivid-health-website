"use client";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { siteConfig } from "@/lib/constants";
import { Shield, FileCheck, Headphones } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-teal-50 pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Text Content */}
          <MotionWrapper direction="up">
            <Badge>For Healthcare Operations Teams</Badge>
            <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.1] text-gray-900 md:text-5xl lg:text-[56px]">
              AI agents that call, so your team can{" "}
              <span className="text-teal-700">care</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 font-body">
              We build and operate AI voice agents that handle outbound and
              inbound calls for collections, enrollment, and scheduling — so
              your staff focuses on decisions, not dial tones.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={siteConfig.bookDemoUrl} variant="primary">
                Book a Demo
              </Button>
              <Button href="#how-it-works" variant="ghost">
                See How It Works
              </Button>
            </div>
          </MotionWrapper>

          {/* Hero Visual */}
          <MotionWrapper direction="right" delay={0.2} className="hidden lg:block">
            <div className="relative">
              {/* Stylized workflow visualization */}
              <div className="rounded-2xl bg-white p-8 shadow-lg">
                <div className="space-y-6">
                  {/* Aging Report */}
                    <div className="flex items-center gap-4 rounded-xl bg-teal-50 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-700">
                      <FileCheck className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-gray-900">Aging Report Ingested</p>
                      <p className="text-sm text-gray-600 font-body">247 accounts prioritized</p>
                    </div>
                  </div>

                  {/* Arrow connector */}
                  <div className="flex justify-center">
                    <div className="h-6 w-px bg-teal-200" />
                  </div>

                  {/* AI Calling */}
                  <div className="flex items-center gap-4 rounded-xl bg-magenta-100 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-magenta-600">
                      <Headphones className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-gray-900">AI Agent Calling</p>
                      <p className="text-sm text-gray-600 font-body">182 calls completed today</p>
                    </div>
                  </div>

                  {/* Arrow connector */}
                  <div className="flex justify-center">
                    <div className="h-6 w-px bg-teal-200" />
                  </div>

                  {/* Dashboard */}
                  <div className="flex items-center gap-4 rounded-xl bg-teal-100 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-700">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-gray-900">Tasks Handed Off</p>
                      <p className="text-sm text-gray-600 font-body">34 cases need human review</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>

        {/* Trust Strip */}
        <MotionWrapper delay={0.4} className="mt-12 flex flex-wrap items-center gap-6 border-t border-teal-200 pt-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 font-body">
            <Shield className="h-5 w-5 text-teal-700" />
            <span>HIPAA Compliant</span>
          </div>
          <div className="hidden h-4 w-px bg-teal-200 sm:block" />
          <p className="text-sm text-gray-600 font-body">
            Designed for skilled nursing facilities and healthcare operators
            nationwide.
          </p>
        </MotionWrapper>
      </div>
    </section>
  );
}
