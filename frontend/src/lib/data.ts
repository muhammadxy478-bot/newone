export const BRAND = {
  name: "LumixaTech",
  domain: "lumixatech.com",
  phoneDisplay: "03292208744",
  phoneHref: "tel:+923292208744",
  whatsappHref: "https://wa.me/923292208744",
  whatsappPrefilledHref:
    "https://wa.me/923292208744?text=Hello%20LumixaTech%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  email: "muhammadxy478@gmail.com",
  emailHref: "mailto:muhammadxy478@gmail.com",
  tagline: "Ideas powered by strategy, design and technology.",
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  short_description: string;
  highlights: string[];
  icon: string;
}

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    slug: "website-development",
    title: "Website Development",
    short_description:
      "Responsive business websites, high-converting ecommerce stores, CMS platforms, and modern Next.js web applications built for speed, visibility, and growth.",
    highlights: [
      "Responsive Business Websites",
      "Ecommerce Storefronts",
      "CMS & Headless Platforms",
      "Custom Web Applications",
    ],
    icon: "globe",
  },
  {
    id: "mobile-app-development",
    number: "02",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short_description:
      "User-focused Android, iOS, and cross-platform mobile applications engineered for seamless UX, rock-solid performance, and long-term scalability.",
    highlights: [
      "Android & iOS Native Apps",
      "Cross-Platform React Native / Flutter",
      "API & Payment Integrations",
      "App Store Deployment",
    ],
    icon: "smartphone",
  },
  {
    id: "ai-data-science",
    number: "03",
    slug: "ai-data-science-solutions",
    title: "AI & Data Science Solutions",
    short_description:
      "Practical AI workflows, intelligent chatbots, predictive analytics, and data pipelines that automate repetitive tasks and unlock actionable business insights.",
    highlights: [
      "AI Agents & LLM Integration",
      "Predictive Analytics & ML Models",
      "Business Intelligence Dashboards",
      "Workflow & Document Automation",
    ],
    icon: "brain",
  },
  {
    id: "custom-software-development",
    number: "04",
    slug: "custom-software-development",
    title: "Custom Software Development",
    short_description:
      "Tailored ERP, CRM, POS, inventory, and enterprise management systems built around your exact workflows to eliminate bottlenecks and streamline operations.",
    highlights: [
      "ERP & CRM Platforms",
      "Cloud POS & Billing Software",
      "SaaS Product Engineering",
      "Legacy System Modernization",
    ],
    icon: "code",
  },
  {
    id: "digital-marketing",
    number: "05",
    slug: "digital-marketing",
    title: "Digital Marketing",
    short_description:
      "Data-driven paid search, social media campaigns, and conversion funnels designed to attract qualified leads and deliver measurable return on ad spend.",
    highlights: [
      "Performance PPC Campaigns",
      "Social Media Management",
      "Conversion Rate Optimization",
      "Lead Generation Funnels",
    ],
    icon: "megaphone",
  },
  {
    id: "seo",
    number: "06",
    slug: "seo",
    title: "SEO",
    short_description:
      "Technical SEO, on-page architecture, keyword strategy, and authority building that lift organic search rankings and drive consistent high-intent traffic.",
    highlights: [
      "Technical & Core Web Vitals SEO",
      "Local & National Search Strategy",
      "Content & Keyword Architecture",
      "Monthly Ranking Analytics",
    ],
    icon: "search",
  },
  {
    id: "branding",
    number: "07",
    slug: "branding",
    title: "Branding",
    short_description:
      "Cohesive brand strategy, memorable logo systems, visual guidelines, and marketing collateral that elevate recognition and build lasting customer trust.",
    highlights: [
      "Brand Strategy & Positioning",
      "Logo & Visual Identity Systems",
      "UI Style Guides & Design Systems",
      "Corporate & Digital Collateral",
    ],
    icon: "palette",
  },
];

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  featured?: boolean;
}

export const TRUST_METRICS: MetricItem[] = [
  {
    value: "250+",
    label: "Digital Projects Delivered",
    sublabel: "Web, mobile, AI & software systems launched",
    featured: true,
  },
  {
    value: "7",
    label: "Core Capabilities",
    sublabel: "End-to-end engineering & growth under one roof",
  },
  {
    value: "98%",
    label: "Client Retention",
    sublabel: "Long-term partnerships built on measurable ROI",
  },
  {
    value: "3.6x",
    label: "Average Growth Lift",
    sublabel: "Across SEO, web performance & conversion funnels",
  },
  {
    value: "24/7",
    label: "Dedicated Support",
    sublabel: "Direct engineering & WhatsApp communication",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Business Discovery & Digital Strategy",
    description:
      "We study your audience, competitors, workflows, and revenue targets before architecting the right web, mobile, AI, or marketing roadmap.",
  },
  {
    number: "02",
    title: "User Experience & Interface Design",
    description:
      "We translate strategy into intuitive user journeys, sharp component systems, and responsive layouts built to convert on every screen.",
  },
  {
    number: "03",
    title: "Full-Stack Engineering & AI Integration",
    description:
      "Our engineers build, integrate, and rigorously test clean, scalable codebases with strong security, fast load times, and reliable APIs.",
  },
  {
    number: "04",
    title: "Launch, SEO & Ongoing Optimization",
    description:
      "We manage smooth deployment, track real analytics, and continuously refine performance, rankings, and features as your business grows.",
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Single Multidisciplinary Team",
    description:
      "Web engineers, mobile developers, AI specialists, SEO strategists, and brand designers collaborating seamlessly.",
  },
  {
    title: "Performance & SEO Engineered In",
    description:
      "Clean semantic markup, sub-second loading budgets, and technical SEO foundations baked into every build from day one.",
  },
  {
    title: "Transparent Milestones & Pricing",
    description:
      "Clear project scopes, weekly staging previews, and predictable timelines with zero hidden surprises.",
  },
  {
    title: "Built to Scale Long-Term",
    description:
      "Modular codebases, documented APIs, and dependable post-launch maintenance so your product evolves effortlessly.",
  },
];

export interface PortfolioProject {
  id: string;
  domain: string;
  category: string;
  title: string;
  client: string;
  summary: string;
  metric: string;
  featured?: boolean;
  previewTheme: "commerce" | "ai" | "mobile" | "erp" | "seo" | "brand";
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "nexacart-commerce",
    domain: "nexacart.lumixatech.com",
    category: "Website Development",
    title: "High-Speed Omnichannel Ecommerce Platform",
    client: "NexaCart Retail Group",
    summary:
      "Re-engineered storefront with instant search, streamlined checkout, and automated inventory sync.",
    metric: "+184% checkout conversion",
    featured: true,
    previewTheme: "commerce",
  },
  {
    id: "pulseai-analytics",
    domain: "pulseai.lumixatech.com",
    category: "AI & Data Science",
    title: "Predictive Demand & AI Customer Support Suite",
    client: "PulseLogistics Technologies",
    summary:
      "Automated ticket triage and ML forecasting dashboard reducing operational response time across teams.",
    metric: "68% faster resolution",
    featured: true,
    previewTheme: "ai",
  },
  {
    id: "medflow-erp",
    domain: "medflow.lumixatech.com",
    category: "Custom Software",
    title: "Multi-Branch Clinic & Billing Management ERP",
    client: "CareBridge Medical Network",
    summary:
      "Role-based patient scheduling, live queue tokens, pharmacy stock tracking, and automated invoicing.",
    metric: "14 clinics unified",
    previewTheme: "erp",
  },
  {
    id: "swiftpay-mobile",
    domain: "app.swiftpay.io",
    category: "Mobile App",
    title: "Cross-Platform Merchant Wallet & Analytics App",
    client: "SwiftPay Commerce",
    summary:
      "Real-time settlement tracking, biometric sign-in, and push alerts built for Android and iOS.",
    metric: "4.9★ app rating",
    previewTheme: "mobile",
  },
  {
    id: "apexlegal-seo",
    domain: "apexadvisory.pk",
    category: "SEO & Digital Marketing",
    title: "Multi-City Technical SEO & Lead Funnel Engine",
    client: "Apex Corporate Advisory",
    summary:
      "Structured service landing architecture, schema markup, and targeted PPC funnels driving inbound leads.",
    metric: "4.2x organic traffic",
    previewTheme: "seo",
  },
];

export interface TestimonialItem {
  serviceTag: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    serviceTag: "Website Development",
    quote:
      "LumixaTech rebuilt our entire storefront from the ground up. Page load times dropped dramatically and our online order volume doubled within the first two months.",
    author: "Usman Tariq",
    role: "Managing Director",
    company: "Urban Craft Retail",
  },
  {
    serviceTag: "AI & Data Science",
    quote:
      "Their AI workflow automation and executive analytics dashboard gave our operations team real-time clarity we never had before. Clean execution and clear communication.",
    author: "Ayesha Siddiqui",
    role: "Head of Operations",
    company: "MetroLink Logistics",
  },
  {
    serviceTag: "Custom Software & Mobile",
    quote:
      "From ERP architecture to our customer mobile app, LumixaTech delivered every milestone on schedule and trained our staff smoothly after launch.",
    author: "Kamran Raza",
    role: "Co-Founder",
    company: "FinEdge Systems",
  },
  {
    serviceTag: "SEO & Branding",
    quote:
      "Our refreshed brand identity paired with LumixaTech's technical SEO roadmap put us on page one for our highest-value service keywords.",
    author: "Hina Farooq",
    role: "Founder",
    company: "Veritas Advisory",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What digital services does LumixaTech provide?",
    answer:
      "LumixaTech delivers Website Development, Mobile App Development, AI & Data Science Solutions, Custom Software Development, Digital Marketing, SEO, and Branding—all under one coordinated engineering and creative team.",
  },
  {
    question: "How quickly can LumixaTech start and deliver a project?",
    answer:
      "We typically kick off discovery within 48 hours of scoping. Focused corporate websites launch in 2–4 weeks, while custom software, mobile apps, and AI solutions are delivered in transparent weekly sprint milestones.",
  },
  {
    question: "Do you build custom AI agents and data analytics dashboards?",
    answer:
      "Yes. Our AI & Data Science team builds practical business automation, RAG knowledge assistants, predictive forecasting models, and live BI dashboards tailored directly to your internal datasets.",
  },
  {
    question: "Can you integrate SEO and digital marketing with our new website?",
    answer:
      "Absolutely. Every LumixaTech website is engineered with clean technical SEO, Core Web Vitals optimization, and analytics tracking out of the box—and our growth team can run ongoing SEO and PPC campaigns post-launch.",
  },
  {
    question: "Do you provide post-launch maintenance and support?",
    answer:
      "Yes. We provide dependable ongoing support, security updates, cloud monitoring, and feature enhancements, with direct access to our team via phone, email, and WhatsApp at 03292208744.",
  },
];
