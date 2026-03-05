"use client";

import Button from "@/components/ui/Button";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { siteConfig } from "@/lib/constants";

interface CTABannerProps {
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function CTABanner({
  headline = "Ready to stop losing revenue to manual workflows?",
  subheadline = "See how Vivid Health can automate your highest-volume calls in weeks, not months.",
  ctaText = "Book a Demo",
  ctaHref = siteConfig.bookDemoUrl,
}: CTABannerProps) {
  return (
    <section className="bg-teal-700 py-16 md:py-20 lg:py-24" aria-label="Call to action">
      <div className="mx-auto max-w-[1200px] px-6 text-center">
        <MotionWrapper>
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl lg:text-[44px] lg:leading-tight">
            {headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-teal-100 font-body">
            {subheadline}
          </p>
          <div className="mt-8">
            <Button href={ctaHref} variant="inverted">
              {ctaText}
            </Button>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
