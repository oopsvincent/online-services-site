"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Landmark,
  Search,
  Settings2,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { exampleProjects } from "@/data/exampleProjects";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const problemPoints = [
  "Your website looks dated or does not exist yet.",
  "You depend too heavily on referrals and word of mouth.",
  "Customers cannot find you clearly on Google or Maps.",
  "Your branding feels inconsistent across online channels.",
  "You do not have a reliable system for leads, calls, or bookings.",
  "Operations still rely on manual follow-ups and disconnected tools.",
];

const frameworkSteps = [
  {
    step: "01",
    title: "Establish",
    description:
      "Build a credible digital foundation with the right website, business profiles, and brand presentation.",
    bullets: ["Website and presence setup", "Branding essentials", "Google Business Profile"],
    icon: Building2,
  },
  {
    step: "02",
    title: "Attract",
    description:
      "Increase visibility and trust so more local customers discover you, compare you confidently, and reach out.",
    bullets: ["Local SEO", "Reviews and reputation", "Marketing assets and content"],
    icon: Search,
  },
  {
    step: "03",
    title: "Grow",
    description:
      "Reduce admin friction with practical systems that help your business handle more demand and operate smoothly.",
    bullets: ["Automation", "Booking workflows", "Internal tools and CRM connections"],
    icon: Settings2,
  },
];

const serviceGroups = [
  {
    title: "Digital Presence",
    description:
      "For businesses that need a professional, trustworthy first impression across every key online touchpoint.",
    bullets: ["Website creation", "Brand presentation", "Business profiles and listings"],
    icon: Landmark,
  },
  {
    title: "Customer Growth",
    description:
      "For businesses that want better visibility, stronger conversion paths, and more qualified calls or bookings.",
    bullets: ["Local SEO", "Lead generation support", "Conversion-focused messaging"],
    icon: TrendingUp,
  },
  {
    title: "Business Systems",
    description:
      "For teams ready to modernize daily operations and remove manual bottlenecks behind the scenes.",
    bullets: ["Automation", "Booking systems", "Internal tools and integrations"],
    icon: ClipboardList,
  },
];

const comparison = [
  {
    title: "Traditional Agency",
    summary: "Often polished on the surface, but slower to move and expensive to maintain.",
    points: ["Multiple layers of communication", "Higher overhead", "Generalized packages"],
  },
  {
    title: "DIY Builder",
    summary: "Fast to start, but limited when your business needs stronger credibility and better growth systems.",
    points: ["Template-driven", "Limited strategy", "Difficult to scale cleanly"],
  },
  {
    title: "Our Consultancy",
    summary: "A direct growth partner focused on business clarity, customer outcomes, and practical execution.",
    points: ["Personal guidance", "Faster execution", "Transparent pricing and priorities"],
  },
];

const trustReasons = [
  "Direct collaboration",
  "Transparent pricing",
  "Modern technology",
  "Fast communication",
  "Business-focused solutions",
  "Long-term support",
];

const howWeWork = [
  "Discovery Call",
  "Strategy & Proposal",
  "Design & Build",
  "Launch",
  "Support & Growth",
];

export default function Home() {
  const featuredProjects = exampleProjects.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,rgba(180,146,88,0.12),transparent_58%)] pointer-events-none" />

      <section className="relative px-4 pb-20 pt-14 sm:px-6 md:pb-28 md:pt-20 lg:px-8">
        <motion.div
          className="mx-auto max-w-6xl"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-7">
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary"
              >
                <ShieldCheck size={14} />
                Trusted Digital Growth Consultancy
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl"
              >
                Help Your Business Get Found, Trusted, and Chosen
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl"
              >
                We help local businesses build a stronger online presence through branding,
                websites, local SEO, automation, and practical digital systems that support
                real business growth.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row">
                <Link href="/audit" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full gap-2 sm:w-auto">
                    Get a Free Presence Audit <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Book a Consultation
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="grid max-w-3xl grid-cols-1 gap-3 text-sm text-muted-foreground sm:grid-cols-3"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/70 px-4 py-3">
                  <CheckCircle2 size={16} className="text-primary" />
                  Clear business-first guidance
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/70 px-4 py-3">
                  <CheckCircle2 size={16} className="text-primary" />
                  Direct collaboration
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/70 px-4 py-3">
                  <CheckCircle2 size={16} className="text-primary" />
                  Flexible entry points
                </div>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="lg:pl-6">
              <div className="rounded-[2rem] border border-border/70 bg-card/85 p-7 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      Business Snapshot
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold">What growth usually needs</h2>
                  </div>
                  <Users className="text-primary" size={26} />
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold">Credibility</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      A polished presence that makes customers trust you before the first call.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold">Visibility</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Better local discoverability across search, maps, and key business listings.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold">Operations</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Simpler lead handling, bookings, and follow-up systems behind the scenes.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm">
                  <span className="font-semibold">Start with the audit</span>
                  <Link href="/audit" className="font-semibold text-primary">
                    See what is holding you back
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-border/60 bg-card/45 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Common Challenges</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Many good businesses are still hard to find, hard to trust, or hard to contact online
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {problemPoints.map((point) => (
              <div
                key={point}
                className="rounded-2xl border border-border/60 bg-background/85 p-5 text-sm leading-7 text-muted-foreground"
              >
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mb-14 max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Simple Framework</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            A clearer way to modernize your business
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            We organize digital growth into three stages so you always know what matters now and what comes next.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {frameworkSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title} delay={index * 0.1} className="border border-border/60 p-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-primary/20">{step.step}</span>
                  <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                    <Icon size={22} />
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {step.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-foreground/85">
                      <CheckCircle2 size={15} className="text-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Core Services</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Business-focused support, not just technical delivery
            </h2>
          </div>
          <Link href="/services">
            <Button variant="outline" className="gap-2">
              Explore Services & Pricing <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {serviceGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Card key={group.title} delay={index * 0.1}>
                <div className="mb-5 w-fit rounded-2xl bg-primary/10 p-3 text-primary">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-2xl font-bold">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{group.description}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {group.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-foreground/85">
                      <CheckCircle2 size={15} className="text-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-card/70 p-8 md:p-12">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Why Choose Us</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Guidance that feels more like a partner than a vendor
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {comparison.map((item, index) => (
              <div
                key={item.title}
                className={`rounded-3xl border p-6 ${
                  index === 2 ? "border-primary/30 bg-primary/10" : "border-border/60 bg-background/70"
                }`}
              >
                <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.summary}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-foreground/85">
                      <CheckCircle2 size={15} className="text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-border/70 bg-card/80 p-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Why Businesses Choose Us</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Trust built through clarity, not manufactured proof
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trustReasons.map((reason) => (
                <div key={reason} className="rounded-2xl border border-border/60 bg-background/75 px-4 py-4 text-sm font-medium">
                  {reason}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border/70 bg-card/80 p-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">How We Work</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              A simple process from first call to launch
            </h2>
            <div className="mt-8 space-y-4">
              {howWeWork.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-3xl border border-border/60 bg-background/75 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
                    {index + 1}
                  </div>
                  <p className="self-center text-sm font-medium text-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Example Projects</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Transparent examples of the work we can build
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              These are concept and demonstration projects designed to show the type of experience, structure, and quality you can expect.
            </p>
          </div>
          <Link href="/example-projects">
            <Button variant="outline" className="gap-2">
              View All Example Projects <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <div key={project.id} className="rounded-3xl border border-border/60 bg-card/80 p-7">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  {project.label}
                </span>
                <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {project.category}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold">{project.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
              <div className="mt-5 rounded-2xl bg-muted/50 px-4 py-3 text-sm">
                <p className="font-semibold text-foreground">Estimated Cost</p>
                <p className="mt-1 text-muted-foreground">{project.cost.USD}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.features.map((feature) => (
                  <span key={feature} className="rounded-full border border-border/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/45 py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Handshake size={14} />
            Early Partner Program
          </div>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            We are building our first documented case studies transparently
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
            We are currently working with our first group of partner businesses and building documented case studies.
            If you&apos;d like to be part of this journey, we&apos;d love to work with you.
          </p>
          <div className="mt-8">
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Book a Discovery Call <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 md:py-28 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-card/85 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)] md:p-14">
          <div className="mx-auto max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <CalendarCheck2 size={14} />
              Strong next step
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Ready to Modernize Your Business?
            </h2>
            <p className="text-base leading-8 text-muted-foreground sm:text-lg">
              Start with a free digital presence audit and get clear, practical feedback on where your business stands today and what will move it forward.
            </p>
            <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
              <Link href="/audit" className="w-full sm:w-auto">
                <Button size="lg" className="w-full gap-2 sm:w-auto">
                  Get Your Free Presence Audit <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
