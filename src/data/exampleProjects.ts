export type ExampleProject = {
  id: string;
  title: string;
  label: string;
  category: string;
  description: string;
  desktopHighlight: string;
  mobileHighlight: string;
  features: string[];
  cost: {
    USD: string;
    EUR: string;
    INR: string;
  };
  timeline: string;
  demoHref: string;
};

export const exampleProjects: ExampleProject[] = [
  {
    id: "modern-restaurant",
    title: "Modern Restaurant Website",
    label: "Concept Project",
    category: "Hospitality",
    description:
      "A polished restaurant experience built to help diners explore the menu, trust the brand, and reserve quickly from mobile.",
    desktopHighlight: "Menu-led storytelling with reservations and gallery sections.",
    mobileHighlight: "Tap-to-call, WhatsApp inquiry, and quick reservation flow.",
    features: ["Menu", "Reservations", "Gallery", "Contact"],
    cost: { USD: "$700 - $1,200", EUR: "EUR 650 - 1,100", INR: "INR 35,000 - 75,000" },
    timeline: "2-3 weeks",
    demoHref: "/example-projects/modern-restaurant",
  },
  {
    id: "dental-clinic",
    title: "Dental Clinic Website",
    label: "Concept Project",
    category: "Healthcare",
    description:
      "A calm, trust-first clinic website designed around services, practitioner confidence, and easy appointment requests.",
    desktopHighlight: "Services, team profiles, and patient reassurance sections.",
    mobileHighlight: "Fast appointment inquiry and essential contact details above the fold.",
    features: ["Appointment booking", "Services", "Team profiles"],
    cost: { USD: "$800 - $1,400", EUR: "EUR 700 - 1,250", INR: "INR 40,000 - 85,000" },
    timeline: "2-4 weeks",
    demoHref: "/example-projects/dental-clinic",
  },
  {
    id: "real-estate-landing",
    title: "Real Estate Landing Page",
    label: "Demonstration Project",
    category: "Property",
    description:
      "A conversion-focused landing page for agents or developers who need listings visibility and stronger lead capture.",
    desktopHighlight: "Hero listings, property highlights, and trust-focused inquiry forms.",
    mobileHighlight: "Quick contact pathways and lead capture for ad traffic.",
    features: ["Property listings", "Lead capture"],
    cost: { USD: "$400 - $800", EUR: "EUR 350 - 700", INR: "INR 20,000 - 50,000" },
    timeline: "1-2 weeks",
    demoHref: "/example-projects/real-estate-landing",
  },
  {
    id: "gym-fitness",
    title: "Gym & Fitness Studio",
    label: "Concept Project",
    category: "Fitness",
    description:
      "A membership-focused site that balances brand energy with clarity around plans, schedules, and joining steps.",
    desktopHighlight: "Plan comparison, testimonials placeholder areas, and trainer highlights.",
    mobileHighlight: "Quick membership inquiry and booking-friendly contact flow.",
    features: ["Membership plans", "Booking forms"],
    cost: { USD: "$650 - $1,200", EUR: "EUR 600 - 1,050", INR: "INR 30,000 - 70,000" },
    timeline: "2-3 weeks",
    demoHref: "/example-projects/gym-fitness",
  },
  {
    id: "salon-spa",
    title: "Salon & Spa Website",
    label: "Demonstration Project",
    category: "Beauty",
    description:
      "A premium salon presence focused on visual trust, services clarity, and simple appointment requests.",
    desktopHighlight: "Services, atmosphere visuals, and promotion-ready sections.",
    mobileHighlight: "Fast contact access and appointment prompts built for local search visitors.",
    features: ["Services", "Appointments"],
    cost: { USD: "$500 - $1,000", EUR: "EUR 450 - 900", INR: "INR 25,000 - 60,000" },
    timeline: "2-3 weeks",
    demoHref: "/example-projects/salon-spa",
  },
  {
    id: "consultant-website",
    title: "Professional Consultant Website",
    label: "Concept Project",
    category: "Professional Services",
    description:
      "A straightforward lead-generation site for consultants who need stronger positioning, credibility, and inquiry flow.",
    desktopHighlight: "Authority-building about section and service-led inquiry path.",
    mobileHighlight: "Simple contact flow for decision-makers visiting from search or referrals.",
    features: ["About", "Services", "Lead generation"],
    cost: { USD: "$450 - $900", EUR: "EUR 400 - 800", INR: "INR 22,000 - 55,000" },
    timeline: "1-3 weeks",
    demoHref: "/example-projects/consultant-website",
  },
];
