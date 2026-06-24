"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import confetti from "canvas-confetti";
import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2, Gauge, Map, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const auditSchema = z.object({
  businessName: z.string().min(2, { message: "Business name must be at least 2 characters." }),
  websiteUrl: z.string().optional(),
  challenges: z.array(z.string()).min(1, { message: "Please select at least one focus area." }),
  clientName: z.string().min(2, { message: "Please enter your name." }),
  clientEmail: z.string().email({ message: "Please enter a valid email address." }),
  clientPhone: z.string().min(8, { message: "Please enter a valid phone number." }),
  additionalGoals: z.string().optional(),
});

type AuditFormData = z.infer<typeof auditSchema>;

function AuditFormContent() {
  const searchParams = useSearchParams();
  const prefilledType = searchParams.get("type");
  const prefilledMin = searchParams.get("min");
  const prefilledMax = searchParams.get("max");

  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const challengeOptions = [
    "Website quality and credibility",
    "Branding and visual consistency",
    "Google visibility and local search",
    "Mobile experience",
    "Lead generation readiness",
    "Bookings, systems, or follow-up workflows",
  ];

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    control,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<AuditFormData>({
    resolver: zodResolver(auditSchema),
    defaultValues: {
      businessName: "",
      websiteUrl: "",
      challenges: [],
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      additionalGoals: "",
    },
  });

  const selectedChallenges = useWatch({
    control,
    name: "challenges",
  }) || [];

  const handleCheckboxToggle = (challenge: string) => {
    if (selectedChallenges.includes(challenge)) {
      setValue(
        "challenges",
        selectedChallenges.filter((item) => item !== challenge),
        { shouldValidate: true },
      );
    } else {
      setValue("challenges", [...selectedChallenges, challenge], { shouldValidate: true });
    }
  };

  const nextStep = async () => {
    if (step === 1) {
      const valid = await trigger(["businessName", "websiteUrl"]);
      if (valid) setStep(2);
      return;
    }

    if (step === 2) {
      const valid = await trigger("challenges");
      if (valid) setStep(3);
    }
  };

  const prevStep = () => setStep((current) => Math.max(1, current - 1));

  const onSubmitForm = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
  };

  if (isSubmitted) {
    const data = getValues();
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-2xl rounded-[2rem] border border-primary/20 bg-card/85 p-8 text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 size={34} />
        </div>
        <h2 className="mt-6 font-display text-3xl font-extrabold">Audit request received</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Thank you, <strong className="text-foreground">{data.clientName}</strong>. We have
          your request for <strong className="text-foreground">{data.businessName}</strong>.
        </p>

        {prefilledType && (
          <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/10 px-4 py-4 text-sm text-primary">
            Planning context received: {prefilledType} scope, ${Number(prefilledMin || 0).toLocaleString()} -
            ${Number(prefilledMax || 0).toLocaleString()}
          </div>
        )}

        <div className="mt-8 rounded-3xl border border-border/60 bg-background/70 p-6 text-left">
          <h3 className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            What happens next
          </h3>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">1. Review:</strong> We assess your website
              quality, brand presentation, search visibility, mobile experience, and lead flow.
            </li>
            <li>
              <strong className="text-foreground">2. Summary:</strong> You receive a clear
              business-focused overview of the biggest gaps and strongest opportunities.
            </li>
            <li>
              <strong className="text-foreground">3. Recommendations:</strong> We outline practical
              next steps you can use right away or discuss in a consultation.
            </li>
          </ul>
        </div>

        <div className="mt-8">
          <Link href="/">
            <Button variant="outline">Return to Homepage</Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Sparkles size={14} />
            Free Digital Presence Audit
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            See how your business shows up online today
          </h1>
          <p className="text-base leading-8 text-muted-foreground">
            This audit reviews the parts of your digital presence that most affect trust,
            visibility, mobile experience, and lead generation readiness.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3 rounded-3xl border border-border/60 bg-card/75 p-5">
            <Gauge className="mt-1 shrink-0 text-primary" size={18} />
            <div>
              <p className="font-semibold">Website quality</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                We look at credibility, clarity, structure, and how well the site supports action.
              </p>
            </div>
          </div>
          <div className="flex gap-3 rounded-3xl border border-border/60 bg-card/75 p-5">
            <Map className="mt-1 shrink-0 text-primary" size={18} />
            <div>
              <p className="font-semibold">Google visibility</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                We review local search presence, discoverability, and business listing basics.
              </p>
            </div>
          </div>
          <div className="flex gap-3 rounded-3xl border border-border/60 bg-card/75 p-5">
            <Users className="mt-1 shrink-0 text-primary" size={18} />
            <div>
              <p className="font-semibold">Lead readiness</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                We identify where calls, forms, bookings, or follow-up systems may be losing momentum.
              </p>
            </div>
          </div>
          <div className="flex gap-3 rounded-3xl border border-border/60 bg-card/75 p-5">
            <FileCheck2 className="mt-1 shrink-0 text-primary" size={18} />
            <div>
              <p className="font-semibold">Professional summary</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                You receive a concise summary with recommended next steps in plain business language.
              </p>
            </div>
          </div>
        </div>

        {prefilledType && (
          <div className="rounded-3xl border border-primary/20 bg-primary/10 p-5 text-sm text-muted-foreground">
            <p className="font-semibold text-primary">Planning context received</p>
            <p className="mt-2">
              Scope: <span className="capitalize">{prefilledType}</span>
              <br />
              Budget range: ${Number(prefilledMin || 0).toLocaleString()} - ${Number(prefilledMax || 0).toLocaleString()}
            </p>
          </div>
        )}
      </div>

      <div className="rounded-[2rem] border border-border/70 bg-card/85 p-6 sm:p-8">
        <div className="mb-8 flex items-center justify-between border-b border-border/60 pb-4">
          {["Business", "Priorities", "Contact"].map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  step >= index + 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {index + 1}
              </span>
              <span className="hidden text-xs font-semibold sm:inline">{label}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <h2 className="font-display text-xl font-bold">Tell us about your business</h2>
              <Input
                label="Business Name *"
                placeholder="Example: Northside Dental"
                error={errors.businessName?.message}
                {...register("businessName")}
              />
              <Input
                label="Website or Google Business Profile Link"
                placeholder="Example: www.yourbusiness.com"
                error={errors.websiteUrl?.message}
                {...register("websiteUrl")}
              />
              <div className="flex justify-end pt-3">
                <Button type="button" onClick={nextStep} className="gap-2">
                  Next Step <ArrowRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold">What should the audit focus on?</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select the areas that matter most right now.
                </p>
              </div>

              <div className="space-y-3">
                {challengeOptions.map((item) => {
                  const isChecked = selectedChallenges.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => handleCheckboxToggle(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition-all ${
                        isChecked
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:bg-muted/35"
                      }`}
                    >
                      <span>{item}</span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded border ${
                          isChecked
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {isChecked && <CheckCircle2 size={12} />}
                      </span>
                    </button>
                  );
                })}
                {errors.challenges && (
                  <span className="text-xs font-medium text-destructive">{errors.challenges.message}</span>
                )}
              </div>

              <div className="flex justify-between pt-3">
                <Button type="button" variant="outline" onClick={prevStep} className="gap-2">
                  <ArrowLeft size={16} /> Back
                </Button>
                <Button type="button" onClick={nextStep} className="gap-2">
                  Next Step <ArrowRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <h2 className="font-display text-xl font-bold">Where should we send the summary?</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Your Name *"
                  placeholder="Alex Mercer"
                  error={errors.clientName?.message}
                  {...register("clientName")}
                />
                <Input
                  label="Phone Number *"
                  placeholder="+1 (555) 0199"
                  error={errors.clientPhone?.message}
                  {...register("clientPhone")}
                />
              </div>

              <Input
                label="Email Address *"
                placeholder="alex@example.com"
                error={errors.clientEmail?.message}
                {...register("clientEmail")}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground/80">
                  Anything else we should know?
                </label>
                <textarea
                  rows={4}
                  placeholder="Share competitors, goals, or any context that would help us review your business more accurately."
                  className="w-full resize-none rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder-muted-foreground/60 transition-all duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary/80"
                  {...register("additionalGoals")}
                />
              </div>

              <div className="flex justify-between pt-3">
                <Button type="button" variant="outline" onClick={prevStep} className="gap-2">
                  <ArrowLeft size={16} /> Back
                </Button>
                <Button type="submit" disabled={isSubmitting} className="gap-2">
                  {isSubmitting ? "Submitting..." : "Request Audit"} <ArrowRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  );
}

export default function Audit() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <Suspense
        fallback={
          <div className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-b-2 border-primary" />
            <p className="mt-4 text-xs text-muted-foreground">Loading audit form...</p>
          </div>
        }
      >
        <AuditFormContent />
      </Suspense>
    </div>
  );
}
