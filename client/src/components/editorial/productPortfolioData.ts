export interface ProductWorkCard {
  idx: string;
  yr: string;
  name: string;
  sub: string;
  tags: string[];
  href?: string;
  image?: string;
  alt: string;
  width?: number;
  height?: number;
  inDevelopment?: boolean;
}

export interface ProofMetric {
  n: string;
  d: string;
  delayClass?: string;
}

export interface ProductDecision {
  num: string;
  project: string;
  title: string;
  desc: string;
  before: string;
  after: string;
  metricLabel: string;
}

export interface ProductCapability {
  i: string;
  t: string;
  m: string;
  p: string;
  colorVar: string;
}

export interface TimelineEntry {
  yr: string;
  role: string;
  org: string;
  desc: string;
}

export const PRODUCT_MARKS = [
  {
    src: "/assets/marks/tata-capital.png",
    alt: "Tata Capital",
    width: 158,
    height: 17,
  },
  {
    src: "/assets/marks/meerolabs.png",
    alt: "MeeroLabs",
    width: 78,
    height: 38,
    offsetY: -2,
  },
  {
    src: "/assets/marks/verizon.png",
    alt: "Verizon",
    width: 83,
    height: 22,
    offsetY: -1,
  },
];

export const PRODUCT_WORDMARKS = [
  "ScreenRoot",
  "NOCT",
  "Flash Tech",
  "Sherlock AI",
];

export const PRODUCT_PROOF: ProofMetric[] = [
  {
    n: "6+ Yrs",
    d: "Product design across fintech, enterprise SaaS, operational systems and AI-native tools",
  },
  {
    n: "81% → 95%",
    d: "Task success rate achieved across Tata Capital Wealth’s end-to-end investment journey",
    delayClass: "d1",
  },
  {
    n: "2,400+",
    d: "Farms tracked on MeeroLink’s dual-surface platform, reaching 94% adoption in 3 months",
    delayClass: "d2",
  },
  {
    n: "30+",
    d: "Reusable design system components shipped across web, iOS and Android for Verizon UCaaS",
    delayClass: "d3",
  },
];

export const PRODUCT_WORK_CARDS: ProductWorkCard[] = [
  {
    idx: "01",
    yr: "2025 – 2026",
    name: "Tata Capital Wealth",
    sub: "End-to-end UX redesign of an HNI wealth management app — lifting task success from 81% to 95%",
    tags: ["Wealth Management", "FinTech", "Design System"],
    href: "/projects/tata-capital-wealth",
    image: "/assets/tata/card.webp",
    alt: "Tata Capital Wealth mobile investment platform UX redesign and visual design system",
    width: 900,
    height: 1230,
  },
  {
    idx: "02",
    yr: "2025 – 2026",
    name: "MeeroLink",
    sub: "Dual-surface agritech platform — farmer mobile app and operations dashboard across 2,400+ farms",
    tags: ["AgriTech Operations", "Mobile & Web", "Design System"],
    href: "/projects/meerolink",
    image: "/assets/meerolink/card.webp",
    alt: "MeeroLink dual-surface agritech farmer Android app and web operations dashboard",
    width: 900,
    height: 1230,
  },
  {
    idx: "03",
    yr: "2022 – 2023",
    name: "Verizon UCaaS",
    sub: "Enterprise messaging and unified communications across web, iOS and Android with a 30+ component system",
    tags: ["Enterprise SaaS", "Cross-Platform UX", "Design System"],
    href: "/projects/verizon-ucaas",
    image: "/assets/verizon/card.webp",
    alt: "BlueJeans by Verizon UCaaS cross-platform enterprise messaging and calling interface",
    width: 900,
    height: 1230,
  },
  {
    idx: "04",
    yr: "In Development · 2026",
    name: "Sherlock",
    sub: "AI-native lead qualification platform helping revenue teams triage and act on high-intent signals faster",
    tags: ["AI-Native B2B", "SaaS Workflows", "2026"],
    inDevelopment: true,
    alt: "Sherlock AI-native lead qualification platform in active development",
  },
];

export const PRODUCT_DECISIONS: ProductDecision[] = [
  {
    num: "01",
    project: "Tata Capital Wealth // Onboarding",
    title: "Redistributing the work",
    desc: "Investors were filling in the same forms twice. I let the Relationship Manager prepare the application first, so investors only had to review and sign.",
    before: "42%",
    after: "22%",
    metricLabel: "Form abandonment",
  },
  {
    num: "02",
    project: "Tata Capital Wealth // Flows",
    title: "One decision, not one button",
    desc: "Most platforms show a single “Invest Now” CTA. I split it into One-Time and SIP, because by that screen the real decision left was how, not whether.",
    before: "4.5 min",
    after: "2.5 min",
    metricLabel: "SIP setup time",
  },
  {
    num: "03",
    project: "MeeroLink // Offline Field Sync",
    title: "Design for the worst connectivity",
    desc: "Field scouts log crop issues from farms with spotty 2G. I designed explicit local-queue sync states instead of silent retries so nothing got lost.",
    before: "73%",
    after: "99.6%",
    metricLabel: "Field-data sync reliability",
  },
  {
    num: "04",
    project: "Verizon UCaaS // Architecture",
    title: "Unifying fragmented workflows",
    desc: "Messaging, calling, and meeting controls behaved like three separate apps. We consolidated core patterns into one shared 30+ component system.",
    before: "3 silos",
    after: "4 platforms",
    metricLabel: "Unified cross-platform UX",
  },
];

export const PRODUCT_CAPABILITIES: ProductCapability[] = [
  {
    i: "01",
    t: "End-to-End Product & UX Design",
    m: "Fintech · Enterprise SaaS · AgriTech",
    p: "Leading discovery, information architecture, and interaction design for complex, regulated, and operationally intensive products—spanning wealth management, field operations, and enterprise communication suites.",
    colorVar: "var(--ed-teal)",
  },
  {
    i: "02",
    t: "Decision & Workflow Architecture",
    m: "Onboarding · Triage · Funnel Clarity",
    p: "Breaking multi-step, high-friction workflows down to the exact decision a user needs to make at each step—cutting abandonment, compressing time-to-complete, and removing ambiguity.",
    colorVar: "var(--ed-wine)",
  },
  {
    i: "03",
    t: "Design Systems & Component Craft",
    m: "Tokens · Cross-platform · Governance",
    p: "Building token-driven UI libraries and interaction patterns across Web, iOS, and Android that scale cleanly with engineering teams and keep multi-surface products consistent.",
    colorVar: "var(--ed-moss)",
  },
  {
    i: "04",
    t: "User Research & Usability Testing",
    m: "Interviews · Personas · Task validation",
    p: "Translating qualitative interviews, field observation, and usability benchmarks into concrete product changes—measuring real-world impact through task success and adoption metrics.",
    colorVar: "var(--ed-slate)",
  },
  {
    i: "05",
    t: "Dual-Surface & Operational Systems",
    m: "Field Mobile · Web Consoles · Offline",
    p: "Designing synchronized experiences for both mobile field operators working in low-connectivity environments and web-based operations teams triaging thousands of live records.",
    colorVar: "var(--ed-rust)",
  },
  {
    i: "06",
    t: "AI-Native Interfaces & Prototyping",
    m: "Agentic flows · Signal triage · Prototypes",
    p: "Shaping transparent, controllable AI-native workflows and high-fidelity interactive prototypes that make automated scoring, recommendations, and triage trustworthy.",
    colorVar: "var(--ed-sea)",
  },
];

export const PRODUCT_CV_TIMELINE: TimelineEntry[] = [
  {
    yr: "September 2025 – April 2026",
    role: "UX Designer",
    org: "ScreenRoot",
    desc: "Redesigned Tata Capital Wealth’s onboarding and portfolio journeys (5M+ downloads, 600K+ users), lifting task success from 81% to 95%, cutting KYC form abandonment from 42% to 22%, and reducing SIP setup time from 4.5 to 2.5 minutes and fund search from 95s to 45s. Built MeeroLink’s shared Android and web design language across 2,400+ farms and 53+ field agents—reaching 94% dashboard adoption and 99.6% field-data sync reliability (up from 73%).",
  },
  {
    yr: "March 2023 – February 2025",
    role: "Creative & Product Design Lead",
    org: "How Iconic Design Studio",
    desc: "Led digital product and e-commerce storefront experiences alongside brand systems across 6 consumer brands—running 20+ founder discovery workshops, simplifying product discovery and checkout flows, and mentoring designers across web and digital touchpoints.",
  },
  {
    yr: "May 2022 – March 2023",
    role: "UX Designer",
    org: "NOCT",
    desc: "Led messaging UX for Verizon’s UCaaS platform across web, iOS and Android—translating 60+ hours of research across 8 personas into validated workflows and expanding the shared design system by 30+ reusable components.",
  },
  {
    yr: "October 2020 – April 2022",
    role: "Product Designer",
    org: "Flash Tech",
    desc: "Delivered 20+ production web and mobile interfaces across 3 e-commerce clients alongside a 20-member cross-functional engineering and product team.",
  },
  {
    yr: "2018 – 2021",
    role: "Bachelor of Computer Applications (BCA)",
    org: "Himalayan University",
    desc: "Undergraduate focus in computer applications, software fundamentals, and web systems.",
  },
];
