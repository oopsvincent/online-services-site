"use client";

import Link from "next/link";
import { ArrowRight, Laptop, Smartphone } from "lucide-react";
import Button from "@/components/ui/Button";
import { exampleProjects } from "@/data/exampleProjects";

export default function ExampleProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <section className="max-w-3xl space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Example Projects</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Examples of the type of digital experiences we can build
        </h1>
        <p className="text-base leading-8 text-muted-foreground sm:text-lg">
          These are transparent concept and demonstration projects, not client case studies.
          They are here to help you understand the quality, structure, and type of work we can create.
        </p>
      </section>

      <section className="mt-14 grid gap-8">
        {exampleProjects.map((project) => (
          <div key={project.id} className="rounded-[2rem] border border-border/70 bg-card/80 p-7 md:p-9">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    {project.label}
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {project.category}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight">{project.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-border/60 bg-background/75 p-5">
                    <div className="mb-3 flex items-center gap-2 text-primary">
                      <Laptop size={16} />
                      <p className="text-xs font-bold uppercase tracking-[0.18em]">Desktop Mockup</p>
                    </div>
                    <div className="aspect-[16/10] rounded-2xl border border-border/60 bg-[linear-gradient(135deg,rgba(143,108,61,0.14),rgba(36,68,92,0.08))] p-4">
                      <div className="h-full rounded-xl border border-white/30 bg-card/90 p-3 shadow-inner">
                        <div className="mb-3 flex gap-2">
                          <span className="h-2.5 w-2.5 rounded-full bg-primary/35" />
                          <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                          <span className="h-2.5 w-2.5 rounded-full bg-primary/20" />
                        </div>
                        <div className="space-y-3">
                          <div className="h-5 w-2/3 rounded-full bg-primary/15" />
                          <div className="h-24 rounded-2xl bg-primary/10" />
                          <div className="grid grid-cols-3 gap-2">
                            <div className="h-12 rounded-xl bg-muted" />
                            <div className="h-12 rounded-xl bg-muted" />
                            <div className="h-12 rounded-xl bg-muted" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-muted-foreground">{project.desktopHighlight}</p>
                  </div>

                  <div className="rounded-3xl border border-border/60 bg-background/75 p-5">
                    <div className="mb-3 flex items-center gap-2 text-primary">
                      <Smartphone size={16} />
                      <p className="text-xs font-bold uppercase tracking-[0.18em]">Mobile Mockup</p>
                    </div>
                    <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-border/60 bg-[linear-gradient(135deg,rgba(36,68,92,0.12),rgba(143,108,61,0.08))]">
                      <div className="h-[85%] w-[38%] rounded-[1.8rem] border border-border bg-card/95 p-2 shadow-lg">
                        <div className="h-full rounded-[1.3rem] border border-border/40 bg-background/90 p-2">
                          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-border" />
                          <div className="space-y-2">
                            <div className="h-4 w-3/4 rounded-full bg-primary/15" />
                            <div className="h-16 rounded-2xl bg-primary/10" />
                            <div className="h-8 rounded-xl bg-muted" />
                            <div className="h-8 rounded-xl bg-muted" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-muted-foreground">{project.mobileHighlight}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-3xl border border-border/60 bg-background/75 p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Key Features</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="rounded-2xl bg-muted/50 px-4 py-3 text-sm font-medium text-foreground">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-border/60 bg-background/75 p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Estimated Cost</p>
                    <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <p><span className="font-semibold text-foreground">USD:</span> {project.cost.USD}</p>
                      <p><span className="font-semibold text-foreground">EUR:</span> {project.cost.EUR}</p>
                      <p><span className="font-semibold text-foreground">INR:</span> {project.cost.INR}</p>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-border/60 bg-background/75 p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Estimated Timeline</p>
                    <p className="mt-4 font-display text-3xl font-extrabold">{project.timeline}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Final timing depends on scope, content readiness, and revisions.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link href={project.demoHref} className="w-full sm:w-auto">
                    <Button variant="outline" className="w-full sm:w-auto">
                      View Demo
                    </Button>
                  </Link>
                  <Link href={`/contact?package=${encodeURIComponent(project.title)}`} className="w-full sm:w-auto">
                    <Button className="w-full gap-2 sm:w-auto">
                      Request Similar Project <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-20 text-center">
        <div className="rounded-[2rem] border border-border/70 bg-card/85 p-8 md:p-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Want a version tailored to your business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
            Start with a consultation or free audit and we will help you decide whether a landing page,
            website, brand refresh, or broader system is the right next move.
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
