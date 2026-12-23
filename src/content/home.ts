export interface HeroRouteOption {
  id: "fresher" | "career-gap" | "non-it";
  label: string;
  stopLabel: string;
  destinationLabel: string;
  summary: string;
  linkLabel: string;
  linkHref: string;
}

export const homeContent = {
  hero: {
    headline: "Start your career in IT or Non-IT",
    subheadline:
      "Placement support, training and career guidance for freshers and experienced candidates in Coimbatore and beyond.",
    primaryCta: { label: "Enquire now", href: "#enquiry" },
    secondaryCta: { label: "Explore programs", href: "/programs/" },
    routeMapTitle: "Your route into a job",
    routeMapHint: "Select your starting point to see your route",
    middleStops: ["Training", "Internship"],
    destinations: ["IT support", "Software", "Non-IT roles"],
    routes: [
      {
        id: "fresher",
        label: "Fresher",
        stopLabel: "Training",
        destinationLabel: "Software",
        summary:
          "Build job-ready skills through hands-on internships and move into software or IT support roles.",
        linkLabel: "Explore internships & training",
        linkHref: "/programs/#internship",
      },
      {
        id: "career-gap",
        label: "Career gap",
        stopLabel: "Training",
        destinationLabel: "IT support",
        summary:
          "Bridge your career break with focused L1 Network Support training and direct placement support.",
        linkLabel: "View L1 Network Support",
        linkHref: "/programs/#l1-network",
      },
      {
        id: "non-it",
        label: "Non-IT background",
        stopLabel: "Internship",
        destinationLabel: "Non-IT roles",
        summary:
          "Transition smoothly into IT or find direct placement in Non-IT domains with dedicated guidance.",
        linkLabel: "See placement services",
        linkHref: "/placement/",
      },
    ] as HeroRouteOption[],
  },
  servicesBento: {
    eyebrow: "What we do",
    title: "Career support and business services",
    description:
      "From helping candidates land their first or next role to delivering software and outsourcing for businesses.",
    items: [
      {
        id: "placement",
        title: "Placement services",
        description:
          "Direct placement support for freshers, experienced professionals, career-gap candidates and Non-IT to IT switchers, plus referral hiring support.",
        href: "/placement/",
        cta: "Explore placement",
        colSpan: "lg:col-span-7 lg:row-span-2",
        featured: true,
        highlights: [
          "IT and Non-IT opportunities",
          "Non-IT to IT career transition",
          "Career-gap placement support",
          "Referral hiring assistance",
        ],
      },
      {
        id: "l1-network",
        title: "L1 Network Support Engineer",
        description:
          "CCNA-level networking fundamentals, IT troubleshooting, system monitoring and ITSM tools with placement support.",
        href: "/programs/#l1-network",
        cta: "View program",
        colSpan: "lg:col-span-5",
      },
      {
        id: "internship",
        title: "Internship & training",
        description:
          "Industry-oriented training with real-time projects in 15, 30 or 60-day durations across software, data, cloud and networking.",
        href: "/programs/#internship",
        cta: "Choose duration",
        colSpan: "lg:col-span-5",
      },
      {
        id: "it-services",
        title: "IT services",
        description:
          "Custom software, web and mobile app development, plus IT staff augmentation.",
        href: "/it-services/",
        cta: "See IT services",
        colSpan: "lg:col-span-4",
      },
      {
        id: "bpo-kpo",
        title: "BPO / KPO",
        description:
          "Back-office support, data entry, XML conversion, EPUB 3 and accessible PDF services.",
        href: "/bpo-kpo/",
        cta: "See BPO / KPO",
        colSpan: "lg:col-span-4",
      },
      {
        id: "crt",
        title: "Campus recruitment training",
        description:
          "Quantitative, logical, verbal and technical preparation for college students.",
        href: "/programs/#crt",
        cta: "View CRT",
        colSpan: "lg:col-span-4",
      },
    ],
  },
  whoWeHelp: {
    eyebrow: "Who we help",
    title: "Built for every stage of your career",
    items: [
      {
        title: "Freshers",
        description:
          "Kickstart your career with structured training, real-time internships and direct placement support.",
      },
      {
        title: "Experienced professionals",
        description:
          "Find your next role with referral hiring support and targeted career guidance.",
      },
      {
        title: "Career-gap candidates",
        description:
          "Restart your IT career confidently with skill refreshers and dedicated placement assistance.",
      },
      {
        title: "Non-IT to IT switchers",
        description:
          "Transition from any background into IT support or software roles with a clear learning path.",
      },
    ],
  },
  careerPath: {
    eyebrow: "Your progression",
    title: "A clear path from learning to placement",
    steps: [
      {
        step: "01",
        title: "Internship & training",
        description:
          "Gain practical, project-based experience in your chosen domain over 15, 30 or 60 days.",
      },
      {
        step: "02",
        title: "L1 Network Support Engineer",
        description:
          "Master networking fundamentals, troubleshooting, monitoring and ITSM workflows.",
      },
      {
        step: "03",
        title: "Placement",
        description:
          "Connect with employers through direct placement support, referral hiring and interview guidance.",
      },
    ],
  },
  domains: {
    eyebrow: "Training domains",
    title: "Skills aligned with industry demand",
    items: [
      "Full Stack",
      "Python",
      "Java",
      "Cybersecurity",
      "Networking",
      "Data & AI",
      "IoT",
      "Cloud & DevOps",
      "Software Testing",
    ],
  },
  whyChoose: {
    eyebrow: "Why choose ARSUS",
    title: "Focused on real outcomes",
    items: [
      {
        title: "Direct placement support",
        description: "We connect candidates directly with hiring opportunities that match their profile.",
      },
      {
        title: "Jobs in IT and Non-IT domains",
        description: "Opportunities across technical, support and Non-IT roles.",
      },
      {
        title: "Support for freshers and experienced",
        description: "Tailored guidance whether you are starting out or stepping up.",
      },
      {
        title: "Career transition from Non-IT to IT",
        description: "Structured pathways to help you switch domains with confidence.",
      },
      {
        title: "Dedicated placement assistance",
        description: "Ongoing support from profile review through to interviews and joining.",
      },
    ],
  },
};
