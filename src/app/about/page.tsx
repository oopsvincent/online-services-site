"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Handshake, Lightbulb, Target } from "lucide-react";
import Button from "@/components/ui/Button";

const values = [
  {
    title: "Clarity over jargon",
    description:
      "Business owners should not need to decode technical language to make good decisions.",
    icon: Lightbulb,
  },
  {
    title: "Strategy before execution",
    description:
      "We start with what your customers need to see, trust, and do before choosing tools.",
    icon: Target,
  },
  {
    title: "Partnership over handoff",
    description:
      "The goal is a long-term relationship that helps your business keep improving, not a one-time project file.",
    icon: Handshake,
  },
];

const process = [
  "Assess your current presence, goals, and competitive landscape.",
  "Prioritize the upgrades that will improve trust, visibility, and customer flow.",
  "Implement the right mix of branding, website, SEO, and systems support.",
  "Stay involved after launch so your business keeps moving forward.",
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Compass size={14} />
            Our Mission
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            We help businesses compete and grow in a digital-first world
          </h1>
          <p className="text-base leading-8 text-muted-foreground sm:text-lg">
            ApexDigital exists to help local and growing businesses present themselves with
            more confidence, become easier to discover, and operate with less friction.
          </p>
          <p className="text-base leading-8 text-muted-foreground">
            That can include websites, local visibility, brand presentation, customer
            journeys, and internal systems. The point is never to sell technology for its
            own sake. The point is to help your business feel more established, more
            efficient, and better prepared for growth.
          </p>
          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <Link href="/audit" className="w-full sm:w-auto">
              <Button className="w-full gap-2 sm:w-auto">
                Get a Free Presence Audit <ArrowRight size={16} />
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto">
                Start a Conversation
              </Button>
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border/70 bg-card/80 p-8">
          <h2 className="font-display text-2xl font-bold">What long-term partnership means here</h2>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground">
            <li className="flex gap-3">
              <CheckCircle2 size={16} className="mt-1 shrink-0 text-primary" />
              Recommendations are tied to business priorities, not trend-driven tools.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 size={16} className="mt-1 shrink-0 text-primary" />
              Projects are scoped around credibility, customer acquisition, and smoother operations.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 size={16} className="mt-1 shrink-0 text-primary" />
              Support continues after launch so your digital presence does not stall.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-20 rounded-[2rem] border border-border/70 bg-card/55 p-8 md:p-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Philosophy</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            The work should make your business easier to trust and easier to choose
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="rounded-3xl border border-border/60 bg-background/80 p-6">
                <div className="mb-4 w-fit rounded-2xl bg-primary/10 p-3 text-primary">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-2xl font-bold">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Process</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            A practical path from scattered presence to stronger growth
          </h2>
        </div>

        <div className="space-y-4">
          {process.map((step, index) => (
            <div key={step} className="flex gap-4 rounded-3xl border border-border/60 bg-card/75 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
                {index + 1}
              </div>
              <p className="text-sm leading-7 text-muted-foreground">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 text-center">
        <div className="rounded-[2rem] border border-border/70 bg-card/85 p-8 md:p-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Build a stronger presence with a partner who understands the bigger picture
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
            The best digital work is not just functional. It helps your business look more
            credible, attract more demand, and run more smoothly.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/services" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto">
                Explore Services
              </Button>
            </Link>
            <Link href="/audit" className="w-full sm:w-auto">
              <Button className="w-full gap-2 sm:w-auto">
                Request an Audit <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
