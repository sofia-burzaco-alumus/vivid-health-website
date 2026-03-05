export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  categorySlug: string;
  readingTime: string;
  featured?: boolean;
  content: string;
}

const posts: BlogPost[] = [
  {
    slug: "ai-voice-agents-revenue-cycle",
    title: "How AI Voice Agents Are Transforming the Healthcare Revenue Cycle",
    excerpt:
      "Manual collections processes drain resources and delay payments. Here's how AI-powered outbound calling is changing the equation for SNFs and healthcare operators.",
    date: "2026-02-20",
    author: "Vivid Health Team",
    category: "Revenue Cycle",
    categorySlug: "revenue-cycle",
    readingTime: "6 min read",
    featured: true,
    content: `
## The State of Healthcare Collections

Healthcare organizations — particularly skilled nursing facilities — face an increasingly complex revenue cycle. Aging reports grow longer, payer mix shifts, and staff turnover makes it nearly impossible to maintain consistent outbound calling operations.

The result: accounts sit untouched, payments are delayed, and revenue slips through the cracks.

## Why Manual Calling Doesn't Scale

The math is simple but brutal. A typical SNF might have 300+ accounts that need outbound calls each week. Each call takes 3-5 minutes of active time, plus dialing, voicemails, and documentation. That's 15-25 hours of staff time — just for one round of calls.

Most facilities can't dedicate that kind of capacity. So accounts age, balances grow, and the likelihood of collection drops with each passing day.

## Enter AI Voice Agents

AI voice agents represent a fundamental shift in how healthcare organizations approach collections. Instead of assigning skilled billing staff to repetitive dialing, AI agents handle the volume while humans handle the exceptions.

Here's what that looks like in practice:

- **Aging reports are ingested automatically** — the AI understands account types, balances, and priorities
- **Calls happen at scale** — hundreds of calls per day, every day, with optimized scripts
- **Every outcome is logged** — payment commitments, disputes, callbacks, voicemails
- **Staff receive structured tasks** — only cases requiring human judgment reach your team

## The Operational Impact

Organizations using AI voice agents for collections typically see:

- 70% reduction in manual dialing time
- 2x faster aging report follow-up cycles
- Complete visibility into call outcomes and staff productivity

## What This Means for Your Team

The goal isn't to replace your billing team — it's to let them do what they're trained for. Complex negotiations, dispute resolution, payment plan arrangements. The work that requires empathy, judgment, and expertise.

AI handles the operational friction. Humans handle the decisions.
    `,
  },
  {
    slug: "referral-conversion-healthcare",
    title: "Why Healthcare Referrals Go Cold — and How to Fix It",
    excerpt:
      "Most healthcare organizations lose 30% of referral leads to slow follow-up. AI-powered referral outreach changes the timeline from days to minutes.",
    date: "2026-02-12",
    author: "Vivid Health Team",
    category: "Care Access & Enrollment",
    categorySlug: "care-access",
    readingTime: "5 min read",
    content: `
## The Referral Response Gap

When a referral comes in, the clock starts ticking. Referral sources — physicians, hospitals, discharge planners — expect fast response. But intake teams are juggling admissions, documentation, and coordination. The result: referrals sit in a queue for 24-48 hours before anyone picks up the phone.

By then, the patient may have been placed elsewhere.

## The Cost of Slow Follow-Up

Research consistently shows that speed-to-contact is the single biggest predictor of referral conversion. Every hour of delay reduces the likelihood of enrollment. For organizations that depend on referral volume — SNFs, home health agencies, specialty clinics — this is a direct revenue problem.

## AI Agents as Your First Responder

AI voice agents can respond to referrals within minutes, not days. They call referral sources to confirm details, gather patient information, and initiate the enrollment process — all while your intake team focuses on admissions that are already in progress.

## Designing the Right Agent

This isn't about deploying a generic chatbot. Effective referral outreach requires:

- Understanding your specific payer mix and admission criteria
- Scripts that match your organization's tone and protocols
- Integration with your referral tracking workflow
- Continuous optimization based on conversion data

## The Results

Organizations using AI-powered referral outreach typically see referral response times drop from 48 hours to under 1 hour, with a measurable increase in conversion rates.
    `,
  },
  {
    slug: "annual-wellness-visit-scheduling",
    title: "The Untapped Revenue in Annual Wellness Visit Scheduling",
    excerpt:
      "40% of eligible Medicare patients miss their Annual Wellness Visit. Proactive AI scheduling outreach can close this gap without adding staff.",
    date: "2026-02-05",
    author: "Vivid Health Team",
    category: "Care Access & Enrollment",
    categorySlug: "care-access",
    readingTime: "4 min read",
    content: `
## The AWV Opportunity

Annual Wellness Visits represent one of the most significant revenue opportunities in primary care and post-acute settings. At $200+ per visit, with high reimbursement rates and relatively low clinical complexity, AWVs should be a priority for every eligible patient.

Yet 40% of eligible patients never get scheduled.

## Why Patients Don't Get Scheduled

The answer is almost never clinical resistance. Patients generally want preventive care. The bottleneck is operational: someone has to identify eligible patients, make the call, navigate scheduling, and confirm the appointment.

For organizations managing panels of hundreds or thousands of patients, this is an enormous outbound calling burden that most teams simply can't handle alongside their other responsibilities.

## AI-Powered Scheduling Outreach

AI voice agents can systematically work through your patient panel, calling eligible patients to schedule their Annual Wellness Visits. The agent handles:

- Patient identification based on eligibility criteria
- Outbound calls with friendly, compliant scripts
- Scheduling based on provider availability
- Confirmation and reminder sequences

## Beyond AWVs

The same approach works for any preventive or recommended visit: chronic care management check-ins, post-discharge follow-ups, screening appointments. Any visit where the barrier isn't clinical but operational.

## Making It Work

The key is not just automation — it's optimization. Effective scheduling outreach requires understanding patient preferences, testing different call times and scripts, and continuously improving based on results. That's the difference between a tool and a managed service.
    `,
  },
  {
    slug: "human-in-the-loop-ai-healthcare",
    title: "Why 'Human-in-the-Loop' Isn't Just a Buzzword in Healthcare AI",
    excerpt:
      "In healthcare, AI that operates without human oversight isn't innovative — it's irresponsible. Here's how the best AI systems are designed to keep humans in control.",
    date: "2026-01-28",
    author: "Vivid Health Team",
    category: "AI in Healthcare Ops",
    categorySlug: "ai-healthcare-ops",
    readingTime: "5 min read",
    content: `
## The Human-AI Balance

Every AI vendor talks about "human-in-the-loop." But in healthcare operations, this isn't a marketing feature — it's a design requirement. When AI systems interact with patients, payers, and referral sources, the stakes are too high for fully autonomous operation.

## What Human-in-the-Loop Actually Means

In practice, human-in-the-loop means:

1. **AI handles volume, humans handle judgment.** The AI makes hundreds of calls. But when a situation requires empathy, negotiation, or clinical context, it creates a structured task for a human team member.

2. **Every AI action is auditable.** Full transcripts, outcome logs, and decision trails. Nothing happens in a black box.

3. **Humans design the guardrails.** Scripts, escalation rules, and handoff criteria are defined by your team. The AI operates within boundaries you set.

4. **Continuous human oversight.** Performance is monitored, scripts are refined, and edge cases are reviewed — by people, not algorithms.

## Why This Matters for Healthcare

Healthcare isn't like e-commerce or SaaS. A billing dispute might involve a patient facing financial hardship. A scheduling call might be with an elderly patient who needs extra time and patience. A referral follow-up might involve sensitive clinical information.

In these contexts, AI should amplify human capability, not replace human judgment.

## The Right Architecture

The best healthcare AI systems are designed as operational infrastructure — they sit inside your workflow, handle the repetitive and high-volume work, and surface the cases that matter to the people who can handle them.

This is the architecture behind Vivid Health: AI handles operational friction, humans handle decisions and relationships.
    `,
  },
  {
    slug: "automation-strategy-snf",
    title: "Building an Automation Strategy for Skilled Nursing Facilities",
    excerpt:
      "SNFs face unique operational challenges. Here's a framework for identifying which processes to automate first — and which to protect.",
    date: "2026-01-20",
    author: "Vivid Health Team",
    category: "Automation Strategy",
    categorySlug: "automation-strategy",
    readingTime: "7 min read",
    content: `
## The SNF Automation Landscape

Skilled nursing facilities operate in a uniquely challenging environment. Tight margins, complex payer mix, high staff turnover, and intense regulatory oversight create a landscape where operational efficiency isn't optional — it's existential.

But not everything should be automated. The key is knowing where AI creates the most value without compromising care quality or compliance.

## Framework: What to Automate

**High-volume, repetitive, rule-based tasks** are ideal candidates for automation:

- Outbound collection calls based on aging reports
- Referral follow-up and enrollment outreach
- Patient scheduling for recommended visits
- Appointment confirmations and reminders

These tasks share common characteristics: they're time-consuming, they follow predictable patterns, and they don't require clinical judgment.

## Framework: What to Protect

**High-judgment, relationship-dependent, clinically-sensitive tasks** should remain human:

- Complex billing disputes and negotiations
- Clinical assessments and care planning
- Family communication about care decisions
- Regulatory compliance documentation

## The Implementation Approach

1. **Start with one use case.** Don't try to automate everything at once. Pick the process with the highest volume and lowest complexity.

2. **Measure the current state.** Before automation, document how many hours the process takes, what the error rate is, and what the outcomes look like.

3. **Deploy and iterate.** The first version won't be perfect. Plan for weekly optimization cycles.

4. **Expand based on results.** Once one process is running smoothly, identify the next candidate.

## The Vivid Approach

At Vivid Health, we follow this framework with every client. We don't sell automation for automation's sake. We identify the specific operational bottlenecks where AI voice agents create measurable impact — and we operate those agents end-to-end so your team can focus on what they do best.
    `,
  },
];

export function getAllPosts(): BlogPost[] {
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  if (categorySlug === "all") return getAllPosts();
  return getAllPosts().filter((post) => post.categorySlug === categorySlug);
}

export function getFeaturedPost(): BlogPost | undefined {
  return posts.find((post) => post.featured);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return [];

  return getAllPosts()
    .filter(
      (post) =>
        post.slug !== currentSlug &&
        post.categorySlug === current.categorySlug
    )
    .slice(0, limit);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
