export const siteConfig = {
  name: "Vivid Health",
  description:
    "AI voice agents for healthcare operations. We automate outbound and inbound calls for collections, enrollment, and scheduling.",
  url: "https://vividhealth.ai",
  ogImage: "/images/og-default.png",
  contactEmail: "sofia@vividhealth.ai",
  bookDemoUrl: "https://calendar.app.google/RMqEUjP9z5VK4Van9",
  calendarSchedulingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ08oHJLOJ_wS8wFZdeoZax9qLjnxsqlhj7UAZi8s_dQQtVt_Q4dNDZLCR5HQ59ia1aNBzRyQYqR?gv=true",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/enrollment", label: "Enrollment" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = {
  products: [
    { href: "/collections", label: "Collections" },
    { href: "/enrollment", label: "Enrollment & Scheduling" },
  ],
  resources: [
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

export const blogCategories = [
  { slug: "all", label: "All" },
  { slug: "ai-healthcare-ops", label: "AI in Healthcare Ops" },
  { slug: "revenue-cycle", label: "Revenue Cycle" },
  { slug: "care-access", label: "Care Access & Enrollment" },
  { slug: "automation-strategy", label: "Automation Strategy" },
] as const;
