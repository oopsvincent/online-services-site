"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gauge, Search, Settings2, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

type Currency = "USD" | "EUR" | "INR";

const standaloneServices = [
  {
    title: "Website Development",
    summary: "A solid business website for owners who need a professional online presence without a larger package.",
    ideal: "Ideal for businesses ready to launch or replace an outdated website.",
    pricing: {
      USD: "$400 - $1,000",
      EUR: "EUR 350 - 900",
      INR: "INR 25,000 - 60,000",
    },
    includes: [
      "Mobile responsive website",
      "Basic SEO setup",
      "Contact forms",
      "WhatsApp integration",
      "Fast hosting guidance",
    ],
  },
  {
    title: "Business Landing Page",
    summary: "A focused single-page experience for businesses that need a fast, affordable online entry point.",
    ideal: "Great for restaurants, clinics, salons, and local services.",
    pricing: {
      USD: "$250 - $600",
      EUR: "EUR 220 - 550",
      INR: "INR 15,000 - 35,000",
    },
    includes: ["Lead capture", "Mobile-first layout", "Clear call-to-action", "Fast launch scope"],
  },
  {
    title: "Branding Starter",
    summary: "A practical brand foundation for owners who need to look more established and consistent.",
    ideal: "Best for new businesses or businesses whose presentation feels dated.",
    pricing: {
      USD: "$150 - $500",
      EUR: "EUR 140 - 450",
      INR: "INR 10,000 - 30,000",
    },
    includes: ["Logo", "Colors", "Typography", "Brand guidelines"],
  },
  {
    title: "Google Business Profile Setup",
    summary: "A cleaner local presence for businesses that need to appear more credible and discoverable.",
    ideal: "Useful for local services and storefront businesses.",
    pricing: {
      USD: "$100 - $250",
      EUR: "EUR 90 - 230",
      INR: "INR 5,000 - 15,000",
    },
    includes: ["Profile setup", "Optimization", "Local visibility improvements"],
  },
  {
    title: "SEO Audit",
    summary: "A review of the visibility and structure issues that may be holding your website back.",
    ideal: "Good for businesses that already have a site but are not seeing enough traction.",
    pricing: {
      USD: "$120 - $350",
      EUR: "EUR 110 - 320",
      INR: "INR 7,500 - 20,000",
    },
    includes: ["Search visibility review", "On-page issues", "Quick-win recommendations"],
  },
  {
    title: "Business Automation Consultation",
    summary: "A strategy session for owners exploring booking systems, CRM flows, or operational improvements.",
    ideal: "Useful before committing to a larger systems project.",
    pricing: {
      USD: "$150",
      EUR: "EUR 140",
      INR: "INR 10,000",
    },
    includes: ["Workflow discussion", "Tool direction", "Practical next-step plan"],
  },
];

const packages = [
  {
    name: "Get Online",
    summary:
      "An approachable starting package for businesses that need a clear, credible digital foundation.",
    pricing: {
      USD: "$1,000 - $2,000",
      EUR: "EUR 900 - 1,800",
      INR: "INR 45,000 - 90,000",
    },
    includes: [
      "Website",
      "Branding essentials",
      "Google Business Profile",
      "Contact forms",
      "WhatsApp setup",
    ],
    icon: Gauge,
    featured: true,
  },
  {
    name: "Get Customers",
    summary:
      "For businesses that already have the basics and now need better visibility and stronger conversion.",
    pricing: {
      USD: "$2,000 - $4,000",
      EUR: "EUR 1,800 - 3,600",
      INR: "INR 90,000 - 180,000",
    },
    includes: [
      "Everything in Get Online",
      "Local SEO",
      "Landing pages",
      "Lead funnels",
      "Analytics",
      "Conversion optimization",
    ],
    icon: Search,
  },
  {
    name: "Grow Operations",
    summary:
      "For scaling businesses that need digital systems to support bookings, follow-up, reporting, or internal workflows.",
    pricing: {
      USD: "$4,000 - $10,000+",
      EUR: "EUR 3,600 - 9,000+",
      INR: "INR 180,000 - 450,000+",
    },
    includes: [
      "Automation",
      "Booking systems",
      "CRM integrations",
      "Dashboards",
      "Custom software",
    ],
    icon: Settings2,
  },
];

export default function Services() {
  const [currency, setCurrency] = useState<Currency>("USD");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <section className="max-w-3xl space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Services & Pricing</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Flexible services for businesses at different stages
        </h1>
        <p className="text-base leading-8 text-muted-foreground sm:text-lg">
          Not every business needs a full transformation right away. You can start with one
          focused service or choose a broader package when the timing is right.
        </p>
      </section>

      <section className="mt-14 rounded-[2rem] border border-border/70 bg-card/55 p-8 md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Start Small</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">
              Need one service? No problem.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
              These standalone services are built for owners who want a clear first step without being pushed into a larger package.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-border bg-background/80 p-1.5">
            {(["USD", "EUR", "INR"] as const).map((item) => (
              <button
                key={item}
                onClick={() => setCurrency(item)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  currency === item ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {standaloneServices.map((service) => (
            <div key={service.title} className="rounded-3xl border border-border/60 bg-background/80 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{service.summary}</p>
                </div>
                <Sparkles size={18} className="shrink-0 text-primary" />
              </div>

              <div className="mt-5 rounded-2xl bg-muted/45 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Starting range
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold">{service.pricing[currency]}</p>
              </div>

              <p className="mt-5 text-sm text-muted-foreground">{service.ideal}</p>
              <ul className="mt-5 space-y-3 text-sm">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2 text-foreground/85">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link href={`/contact?package=${encodeURIComponent(service.title)}`} className="mt-6 block">
                <Button variant="outline" className="w-full justify-center">
                  Ask About {service.title}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-[2rem] border border-border/70 bg-card/55 p-8 md:p-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Growth Packages</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Three packages for broader growth needs</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            These packages bundle the most common priorities together for businesses that want a more complete step forward.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.name}
                className={`rounded-3xl border p-7 ${
                  pkg.featured ? "border-primary/30 bg-primary/10" : "border-border/60 bg-background/80"
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="rounded-2xl bg-primary/10 p-3 text-primary">
                    <Icon size={22} />
                  </div>
                  {pkg.featured && (
                    <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground">
                      Most Popular
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{pkg.summary}</p>
                <div className="mt-5 rounded-2xl bg-muted/45 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Typical investment
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold">{pkg.pricing[currency]}</p>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex gap-2 text-foreground/85">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/contact?package=${encodeURIComponent(pkg.name)}`} className="mt-7 block">
                  <Button variant={pkg.featured ? "primary" : "outline"} className="w-full justify-center">
                    Discuss {pkg.name}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-xs leading-6 text-muted-foreground">
          Regional pricing is intentional. Indian pricing is kept significantly more accessible than western-market pricing while maintaining a premium positioning.
        </p>
      </section>

      <section className="mt-20 text-center">
        <div className="rounded-[2rem] border border-border/70 bg-card/85 p-8 md:p-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Not sure what fits your budget yet?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
            Start with the free digital presence audit and we will help you narrow down the right next step without overcommitting.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/audit" className="w-full sm:w-auto">
              <Button className="w-full gap-2 sm:w-auto">
                Get a Free Presence Audit <ArrowRight size={16} />
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto">
                Book a Discovery Call
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
