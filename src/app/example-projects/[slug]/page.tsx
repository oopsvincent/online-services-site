import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Laptop, Smartphone } from "lucide-react";
import Button from "@/components/ui/Button";
import { exampleProjects } from "@/data/exampleProjects";

export default async function ExampleProjectDetailPage(props: PageProps<"/example-projects/[slug]">) {
  const { slug } = await props.params;
  const project = exampleProjects.find((item) => item.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <Link href="/example-projects" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft size={16} />
        Back to Example Projects
      </Link>

      <section className="mt-8 rounded-[2rem] border border-border/70 bg-card/85 p-8 md:p-10">
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            {project.label}
          </span>
          <span className="rounded-full bg-muted px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {project.category}
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">{project.description}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border/60 bg-background/75 p-6">
            <div className="mb-3 flex items-center gap-2 text-primary">
              <Laptop size={16} />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Desktop Mockup</p>
            </div>
            <div className="aspect-[16/10] rounded-2xl border border-border/60 bg-[linear-gradient(135deg,rgba(143,108,61,0.14),rgba(36,68,92,0.08))] p-4">
              <div className="h-full rounded-xl border border-white/30 bg-card/90 p-4 shadow-inner">
                <div className="mb-4 flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/35" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/20" />
                </div>
                <div className="space-y-3">
                  <div className="h-6 w-2/3 rounded-full bg-primary/15" />
                  <div className="h-28 rounded-2xl bg-primary/10" />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-14 rounded-xl bg-muted" />
                    <div className="h-14 rounded-xl bg-muted" />
                    <div className="h-14 rounded-xl bg-muted" />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.desktopHighlight}</p>
          </div>

          <div className="rounded-3xl border border-border/60 bg-background/75 p-6">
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
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.mobileHighlight}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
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

          <div className="rounded-3xl border border-border/60 bg-background/75 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Estimated Scope</p>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <p><span className="font-semibold text-foreground">USD:</span> {project.cost.USD}</p>
              <p><span className="font-semibold text-foreground">EUR:</span> {project.cost.EUR}</p>
              <p><span className="font-semibold text-foreground">INR:</span> {project.cost.INR}</p>
              <p><span className="font-semibold text-foreground">Timeline:</span> {project.timeline}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href={`/contact?package=${encodeURIComponent(project.title)}`} className="w-full sm:w-auto">
            <Button className="w-full gap-2 sm:w-auto">
              Request Similar Project <ArrowRight size={16} />
            </Button>
          </Link>
          <Link href="/audit" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto">
              Get a Free Presence Audit
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
