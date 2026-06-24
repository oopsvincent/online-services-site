"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck, Star } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-border/70 bg-card/70">
      <div className="border-b border-border/60 bg-muted/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-primary/10 p-2 text-primary">
              <Star className="fill-primary" size={20} />
            </span>
            <div>
              <p className="font-semibold text-foreground">Business-first guidance from start to launch</p>
              <p className="text-xs text-muted-foreground">
                Clear priorities, direct communication, and practical digital improvements.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-primary/10 p-2 text-primary">
              <ShieldCheck size={20} />
            </span>
            <div>
              <p className="font-semibold text-foreground">Built for trust, visibility, and smoother operations</p>
              <p className="text-xs text-muted-foreground">
                The goal is not more tech. The goal is a stronger business presence.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground">
                A
              </span>
              <div>
                <span className="block font-display text-lg font-extrabold tracking-tight">ApexDigital</span>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Growth Consultancy
                </span>
              </div>
            </Link>
            <p className="text-sm leading-7 text-muted-foreground">
              Helping businesses build a stronger online presence, attract better demand,
              and modernize the systems that support growth.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-primary">Services</Link></li>
              <li><Link href="/about" className="hover:text-primary">About</Link></li>
              <li><Link href="/example-projects" className="hover:text-primary">Example Projects</Link></li>
              <li><Link href="/audit" className="hover:text-primary">Free Presence Audit</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Focus Areas
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>Professional digital presence</li>
              <li>Local visibility and SEO</li>
              <li>Lead generation pathways</li>
              <li>Booking and workflow systems</li>
              <li>Long-term digital support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-2.5">
                <Mail size={16} className="mt-0.5 text-primary" />
                <a href="mailto:alex@apexdigital.agency" className="hover:text-primary">
                  alex@apexdigital.agency
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 text-primary" />
                <a href="tel:+15550199" className="hover:text-primary">
                  +1 (555) 0199
                </a>
              </li>
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 text-primary" />
                <span>Chicago, IL</span>
              </li>
            </ul>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Book a Consultation <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} ApexDigital. Trusted digital growth support for modern local businesses.</p>
          <div className="flex gap-6">
            <Link href="/audit" className="hover:text-foreground">Free Audit</Link>
            <Link href="/contact" className="hover:text-foreground">Privacy</Link>
            <Link href="/contact" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
