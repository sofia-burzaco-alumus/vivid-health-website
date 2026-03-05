"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { siteConfig } from "@/lib/constants";
import { Shield, Clock, Settings, CheckCircle2, Loader2, AlertCircle, Calendar } from "lucide-react";

const roles = [
  "Billing Manager",
  "Referral Coordinator",
  "Administrator",
  "Clinical Director",
  "Revenue Cycle Director",
  "Other",
];

const productOptions = [
  { id: "collections", label: "Collections" },
  { id: "enrollment", label: "Enrollment & Scheduling" },
  { id: "both", label: "Both / Not sure" },
];

interface FormErrors {
  name?: string;
  organization?: string;
  email?: string;
  role?: string;
}

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    role: "",
    products: [] as string[],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.organization.trim()) newErrors.organization = "Organization name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.role) newErrors.role = "Please select your role.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to send");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleProductToggle = (productId: string) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.includes(productId)
        ? prev.products.filter((p) => p !== productId)
        : [...prev.products, productId],
    }));
  };

  if (status === "success") {
    return (
      <section className="min-h-[60vh] flex items-center justify-center py-32">
        <div className="mx-auto max-w-lg px-6 text-center">
          <MotionWrapper>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 mb-6">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h1 className="font-heading text-3xl font-bold text-gray-900">
              Thanks, {formData.name.split(" ")[0]}.
            </h1>
            <p className="mt-4 text-lg text-gray-600 font-body">
              We&apos;ll be in touch within 1 business day to schedule your demo.
            </p>
          </MotionWrapper>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Form */}
          <MotionWrapper direction="left">
            <Badge>Get Started</Badge>
            <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl">
              Contact Us
            </h1>
            <p className="mt-3 text-lg text-gray-600 font-body">
              Have questions or want to learn more? Send us a message and we&apos;ll be in touch.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-body font-medium text-gray-900 mb-1.5">
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onBlur={() => { if (errors.name) validate(); }}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-[15px] font-body text-gray-900 transition-colors focus:border-teal-500 focus:ring-0 focus:outline-none"
                  placeholder="Jane Smith"
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-error font-body flex items-center gap-1" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Organization */}
              <div>
                <label htmlFor="organization" className="block text-sm font-body font-medium text-gray-900 mb-1.5">
                  Organization <span className="text-error">*</span>
                </label>
                <input
                  id="organization"
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  onBlur={() => { if (errors.organization) validate(); }}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-[15px] font-body text-gray-900 transition-colors focus:border-teal-500 focus:ring-0 focus:outline-none"
                  placeholder="Sunrise Skilled Nursing"
                />
                {errors.organization && (
                  <p className="mt-1.5 text-sm text-error font-body" role="alert">
                    {errors.organization}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-body font-medium text-gray-900 mb-1.5">
                  Work Email <span className="text-error">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onBlur={() => { if (errors.email) validate(); }}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-[15px] font-body text-gray-900 transition-colors focus:border-teal-500 focus:ring-0 focus:outline-none"
                  placeholder="jane@sunrisesnf.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-error font-body" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Role */}
              <div>
                <label htmlFor="role" className="block text-sm font-body font-medium text-gray-900 mb-1.5">
                  Role / Title <span className="text-error">*</span>
                </label>
                <select
                  id="role"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  onBlur={() => { if (errors.role) validate(); }}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-[15px] font-body text-gray-900 transition-colors focus:border-teal-500 focus:ring-0 focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="">Select your role</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                {errors.role && (
                  <p className="mt-1.5 text-sm text-error font-body" role="alert">
                    {errors.role}
                  </p>
                )}
              </div>

              {/* Product Interest */}
              <fieldset>
                <legend className="block text-sm font-body font-medium text-gray-900 mb-3">
                  Product Interest
                </legend>
                <div className="flex flex-wrap gap-3">
                  {productOptions.map((option) => (
                    <label
                      key={option.id}
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-body cursor-pointer transition-all min-h-[44px] ${
                        formData.products.includes(option.id)
                          ? "border-teal-700 bg-teal-50 text-teal-700"
                          : "border-gray-200 text-gray-600 hover:border-teal-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.products.includes(option.id)}
                        onChange={() => handleProductToggle(option.id)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded border ${
                          formData.products.includes(option.id)
                            ? "border-teal-700 bg-teal-700"
                            : "border-gray-300"
                        }`}
                      >
                        {formData.products.includes(option.id) && (
                          <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </span>
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-body font-medium text-gray-900 mb-1.5">
                  Message <span className="text-gray-600 font-normal">(optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-[15px] font-body text-gray-900 transition-colors focus:border-teal-500 focus:ring-0 focus:outline-none resize-none"
                  placeholder="Tell us about your current operations or what you're looking to improve..."
                />
              </div>

              {/* Error message */}
              {status === "error" && (
                <div className="flex items-center gap-2 rounded-lg bg-error/10 px-4 py-3 text-sm text-error font-body" role="alert">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  Something went wrong. Please try again or email us directly at{" "}
                  <a href={`mailto:${siteConfig.contactEmail}`} className="underline font-medium">
                    {siteConfig.contactEmail}
                  </a>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-lg bg-teal-700 text-white px-8 py-3 font-heading font-medium text-[15px] transition-all duration-200 hover:bg-teal-500 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer min-h-[48px]"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>

              {/* Privacy note */}
              <p className="text-sm text-gray-600 font-body">
                Your information is handled in accordance with our{" "}
                <a href="/privacy" className="text-teal-700 hover:text-teal-500 underline transition-colors">
                  Privacy Policy
                </a>
                . We do not share your data with third parties.
              </p>
            </form>
          </MotionWrapper>

          {/* Context Panel */}
          <MotionWrapper direction="right" className="lg:pt-24">
            <div className="rounded-2xl bg-teal-50 p-8 lg:sticky lg:top-28">
              <h2 className="font-heading text-xl font-bold text-gray-900">
                Prefer to book directly?
              </h2>
              <p className="mt-3 text-[15px] text-gray-600 font-body leading-relaxed">
                Schedule a 30-minute walkthrough of how our AI voice agents can
                fit into your operations.
              </p>

              <div className="mt-6">
                <Button href={siteConfig.bookDemoUrl} variant="primary" className="w-full">
                  <Calendar className="h-4 w-4" />
                  Book a Demo
                </Button>
              </div>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Shield,
                    text: "HIPAA-compliant infrastructure",
                  },
                  {
                    icon: Clock,
                    text: "No commitment required",
                  },
                  {
                    icon: Settings,
                    text: "Tailored to your workflows",
                  },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-100">
                      <item.icon className="h-5 w-5 text-teal-700" />
                    </div>
                    <span className="text-[15px] font-body font-medium text-gray-900">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-white p-5 border border-teal-100">
                <p className="text-sm text-gray-600 font-body leading-relaxed">
                  &ldquo;Vivid understood our operations from day one. The demo
                  showed us exactly how AI agents would fit alongside our
                  existing billing workflow.&rdquo;
                </p>
                <p className="mt-3 text-sm font-heading font-semibold text-gray-900">
                  — Healthcare Operations Director
                </p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
