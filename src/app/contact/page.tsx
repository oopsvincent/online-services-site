"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowRight, Calendar, CheckCircle2, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const contactSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(8, { message: "Please enter a valid phone number." }),
  businessName: z.string().optional(),
  message: z.string().min(5, { message: "Message must be at least 5 characters." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

function ContactContent() {
  const searchParams = useSearchParams();
  const prefilledPackage = searchParams.get("package");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      businessName: "",
      message: prefilledPackage
        ? `I would like to discuss the ${prefilledPackage} package for my business.`
        : "",
    },
  });

  const onSubmitContact = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormSubmitted(true);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Contact</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Talk through your business goals with a real partner
          </h1>
          <p className="text-base leading-8 text-muted-foreground">
            Reach out if you want help modernizing your presence, improving visibility, or
            making your business systems work more smoothly.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <div className="rounded-3xl border border-border/60 bg-card/75 p-5">
            <Mail className="text-primary" size={18} />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Email</p>
            <a href="mailto:alex@apexdigital.agency" className="mt-2 block text-sm font-semibold">
              alex@apexdigital.agency
            </a>
          </div>
          <div className="rounded-3xl border border-border/60 bg-card/75 p-5">
            <Phone className="text-primary" size={18} />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Phone</p>
            <a href="tel:+15550199" className="mt-2 block text-sm font-semibold">
              +1 (555) 0199
            </a>
          </div>
          <div className="rounded-3xl border border-border/60 bg-card/75 p-5">
            <MapPin className="text-primary" size={18} />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Location</p>
            <p className="mt-2 text-sm font-semibold">Chicago, IL</p>
            <p className="text-sm text-muted-foreground">Serving local and growing businesses</p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border/70 bg-card/85 p-6">
          <div className="flex items-center gap-2">
            <Calendar className="text-primary" size={18} />
            <h2 className="font-display text-xl font-bold">Best for first conversations</h2>
          </div>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Come prepared with your website, Google Business Profile, or any current
            marketing materials. We can quickly identify what is helping, what is missing,
            and what deserves priority first.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-border/70 bg-card/85 p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-2 border-b border-border/60 pb-4">
          <MessageSquare className="text-primary" size={18} />
          <h2 className="font-display text-xl font-bold">Send a message</h2>
        </div>

        {formSubmitted ? (
          <div className="py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">Message sent</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
              Thank you for reaching out. We will review your message and follow up with the
              next best step.
            </p>
            <Button variant="outline" size="sm" className="mt-6" onClick={() => setFormSubmitted(false)}>
              Send Another Message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmitContact)} className="space-y-5">
            <Input
              label="Full Name *"
              placeholder="Alex Mercer"
              error={errors.fullName?.message}
              {...register("fullName")}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Email Address *"
                placeholder="alex@example.com"
                error={errors.email?.message}
                {...register("email")}
              />
              <Input
                label="Phone Number *"
                placeholder="+1 (555) 0199"
                error={errors.phone?.message}
                {...register("phone")}
              />
            </div>

            <Input
              label="Business Name"
              placeholder="Example: Northside Dental"
              error={errors.businessName?.message}
              {...register("businessName")}
            />

            <Textarea
              label="How can we help? *"
              placeholder="Tell us what you are trying to improve: visibility, bookings, trust, operations, or a broader digital refresh."
              error={errors.message?.message}
              {...register("message")}
            />

            <Button type="submit" disabled={isSubmitting} className="w-full justify-center gap-2">
              {isSubmitting ? "Sending..." : "Send Message"} <ArrowRight size={16} />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <Suspense
        fallback={
          <div className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-b-2 border-primary" />
            <p className="mt-4 text-xs text-muted-foreground">Loading contact form...</p>
          </div>
        }
      >
        <ContactContent />
      </Suspense>
    </div>
  );
}
