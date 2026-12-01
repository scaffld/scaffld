/**
 * SCAFFLD site content — all copy and contact data, separate from presentation.
 * No prices are published on the site; quotes are given after consultation.
 */
import okthaHero from "@/assets/oktha/hero.webp";
import reigniteHero from "@/assets/redistrict/hero.webp";
import savannaHero from "@/assets/thesavanna/hero.webp";
import opalineHero from "@/assets/opaline/hero.webp";
import ngwarungHero from "@/assets/ngwarung/hero.webp";
import polykromyHero from "@/assets/polykromy/hero.webp";
import pawonHero from "@/assets/pawon/hero.webp";
import imamHero from "@/assets/imam/hero.webp";
import oririHero from "@/assets/oriri/hero.webp";
import discoveryIcon from "@/assets/process/discovery.webp";
import planningIcon from "@/assets/process/planning.webp";
import designIcon from "@/assets/process/design.webp";
import developmentIcon from "@/assets/process/development.webp";
import launchIcon from "@/assets/process/launch.webp";
import supportIcon from "@/assets/process/support.webp";

const WHATSAPP_NUMBER = "6285123637703";
export const WHATSAPP_DISPLAY = "+62 851-2363-7703";

export const waLink = (text = "") =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const brand = {
  name: "SCAFFLD",
  version: "V.01",
  year: "2026",
  tagline: "Websites for every kind of business",
  support: "Online fast, built to sell",
  principle: "Good websites. Clear solutions. No unnecessary complexity.",
};

/**
 * Selected work, shown in the Projects carousel. Images live in src/assets so Vite
 * fingerprints them; 16:9 hero captures fit the landscape cards without cropping.
 */
export const projects = [
  {
    key: "oktha",
    title: "Oktha Viano",
    type: "Portfolio website",
    place: "Malang",
    image: okthaHero,
    url: "https://okthaviano.netlify.app",
    description:
      "A personal portfolio for a video editor — editorial type, a calm grid and a works archive that lets the reels speak.",
  },
  {
    key: "reignite",
    title: "Reignite District",
    type: "Brand & catalog website",
    place: "Malang",
    image: reigniteHero,
    url: "https://reignitedistrict.netlify.app",
    description:
      "A streetwear label with a field-manual attitude: oversized type, halftone imagery and a browsable product catalog.",
  },
  {
    key: "savanna",
    title: "The Savanna",
    type: "Property website",
    place: "Batu",
    image: savannaHero,
    url: "https://thesavanna.id",
    description:
      "Highland villas in Batu, bilingual ID/EN, with villa detail pages and an investment section for buyers.",
  },
  {
    key: "opaline",
    title: "Opaline",
    type: "Digital invitation studio",
    place: "Indonesia",
    image: opalineHero,
    url: "https://opaline-official.netlify.app",
    description:
      "Digital wedding invitations — soft editorial type, invitation templates, packages and a personalised cover for every guest.",
  },
  {
    key: "ngwarung",
    title: "NGwarung",
    type: "Web application",
    place: "Indonesia",
    image: ngwarungHero,
    url: "https://ngwarung.vercel.app",
    description:
      "Point-of-sale and stock management for small shops, built to keep ringing up sales when the internet drops.",
  },
  {
    key: "pawon",
    title: "Pawon Kemepyar",
    type: "Restaurant website",
    place: "Java",
    image: pawonHero,
    url: "https://pawonkemepyar.netlify.app",
    description:
      "A Javanese kitchen with warm, traditional character — full menu with prices, gallery, location and WhatsApp reservations.",
  },
  {
    key: "oriri",
    title: "Oriri",
    type: "SaaS platform",
    place: "Indonesia",
    image: oririHero,
    url: "https://oririphotobooth.vercel.app",
    description:
      "Photobooth software for event vendors: a branded booth on any laptop, QR downloads for guests and a gallery per event.",
  },
  {
    key: "polykromy",
    title: "Polykromy",
    type: "Studio website",
    place: "Indonesia",
    image: polykromyHero,
    url: "https://imamaffandi.github.io/polykromy/",
    description:
      "An independent Roblox game studio — pixel type, loud colour and a scroll story that builds a world as you go.",
  },
  {
    key: "imam",
    title: "Imam Affandi",
    type: "Portfolio website",
    place: "Malang",
    image: imamHero,
    url: "https://imamaffandi.my.id",
    description:
      "A creative developer's portfolio: projects on a painted landscape, browsed as a 3D card carousel.",
  },
];

/** Primary navigation (routes). `count` renders as a superscript, like an index. */
export const nav = [
  { to: "/", label: "Index" },
  { to: "/projects", label: "Projects", count: projects.length },
  { to: "/about", label: "About" },
];

/** Social profiles. WhatsApp is linked separately through `waLink`. */
export const social = [
  { label: "Instagram", href: "https://www.instagram.com/scaffld.labs/" },
  { label: "TikTok", href: "https://www.tiktok.com/@scaffld.labs" },
];

export const home = {
  intro:
    "is a web studio building websites and digital solutions for every kind of business. We don't limit ourselves to particular industries or website types — from straightforward landing pages to complex web applications, every project is built around what the business actually needs, designed with care and developed properly.",
  approach:
    "Some businesses need a simple online presence. Others need a complete digital system. We help you find the right solution and build it properly — online fast, built to sell.",
};

/** `projects` are keys into `projects`; their screenshots illustrate each service. */
export const services = [
  {
    key: "web",
    projects: ["oktha", "savanna"],
    title: "Website Development",
    short: "Websites",
    value:
      "A professional home for your business online — clear, fast and easy to find.",
    items: [
      "Landing pages",
      "Company profile websites",
      "Corporate websites",
      "Portfolio websites",
      "Product & service websites",
      "Campaign websites",
      "Custom multi-page websites",
    ],
  },
  {
    key: "app",
    projects: ["ngwarung", "oriri"],
    title: "Web Application Development",
    short: "Web apps",
    value:
      "Software shaped around how your team actually works — replacing spreadsheets and manual steps.",
    items: [
      "Custom web applications",
      "Admin dashboards",
      "Internal management systems",
      "Workflow management",
      "Client portals",
      "Custom business platforms",
    ],
  },
  {
    key: "shop",
    projects: ["pawon", "reignite"],
    title: "E-commerce & Digital Platforms",
    short: "E-commerce",
    value:
      "Let customers browse, order, book and pay — without leaving your website.",
    items: [
      "Online stores",
      "Product catalogs",
      "Ordering systems",
      "Booking & reservation platforms",
      "Payment integrations",
      "Custom digital platforms",
    ],
  },
  {
    key: "design",
    projects: ["opaline", "polykromy"],
    title: "UI/UX & Website Design",
    short: "UI/UX design",
    value:
      "Interfaces that make sense at first glance and look like your brand on every screen.",
    items: [
      "Website redesign",
      "Interface design",
      "User experience optimization",
      "Responsive layouts",
      "Wireframes & prototypes",
      "Design systems",
    ],
  },
  {
    key: "care",
    projects: ["imam", "oktha"],
    title: "Maintenance & Optimization",
    short: "Maintenance",
    value:
      "Keep an existing site fast, secure, findable and up to date after launch.",
    items: [
      "Website maintenance",
      "Technical SEO",
      "Performance optimization",
      "Hosting & deployment",
      "Website migration",
      "Security improvements",
      "Bug fixes & ongoing support",
    ],
  },
];

/** Standard website packages — scope only, prices are quoted on request. */
export const packages = [
  {
    name: "Starter",
    summary: "One focused page that gets you found and contacted.",
    features: ["1 page", "WhatsApp button", "Gallery & Maps"],
    days: 5,
  },
  {
    name: "Business",
    summary: "A complete multi-page website for a growing business.",
    features: ["6 pages", "2 languages", "Contact form", "Google + SEO"],
    days: 14,
  },
  {
    name: "Premium",
    summary: "Sell or take bookings online, with payment built in.",
    features: ["Booking / shop & online payment", "Advanced SEO"],
    days: 21,
  },
];

export const included = [
  "Domain + hosting for 1 year",
  "SSL certificate",
  "30-day warranty",
];

export const extras = [
  "Monthly maintenance",
  "Website redesign",
  "Google Business + SEO",
  "Extra pages",
  "Extra languages",
];

export const customNote =
  "Need something more specific? We also build custom websites and web applications based on your requirements.";

/** `icon` is a transparent line icon, drawn in the current text colour via a CSS mask. */
export const process = [
  {
    title: "Discovery",
    icon: discoveryIcon,
    text: "Understand the business, goals, audience and requirements.",
  },
  {
    title: "Planning",
    icon: planningIcon,
    text: "Determine the right structure, features and technology.",
  },
  {
    title: "Design",
    icon: designIcon,
    text: "Create the interface and establish the visual direction.",
  },
  {
    title: "Development",
    icon: developmentIcon,
    text: "Build the website and integrate the required functionality.",
  },
  {
    title: "Launch",
    icon: launchIcon,
    text: "Deploy, test, optimise and deliver the website.",
  },
  {
    title: "Support",
    icon: supportIcon,
    text: "Maintenance and assistance whenever you need it.",
  },
];

export const why = [
  {
    title: "Built for your requirements",
    text: "Scope follows what your business needs — not a template we sell to everyone.",
  },
  {
    title: "Design & development, one team",
    text: "The people who design the site are the people who build it. Nothing gets lost in a handoff.",
  },
  {
    title: "Responsive on every device",
    text: "Phones first, then tablets, laptops and large screens.",
  },
  {
    title: "Maintainable code",
    text: "Organised, readable code that can grow with the business.",
  },
  {
    title: "Performance-conscious",
    text: "Optimised images, lean pages and fast loading as a default.",
  },
  {
    title: "Transparent scope",
    text: "A written scope, agreed before any work starts.",
  },
  {
    title: "Direct communication",
    text: "Talk to the people doing the work — over WhatsApp, not ticket queues.",
  },
];

export const faqs = [
  {
    q: "What information do I need to prepare before starting?",
    a: "Your logo, basic business information, the text you want on the site, photos, and a few websites you like. Missing some of it? We'll guide you through what's needed.",
  },
  {
    q: "How long does website development take?",
    a: "Our standard packages are estimated at 5 days (Starter), 14 days (Business) and 21 days (Premium). Custom projects are scheduled after consultation. Timelines depend on how quickly content and feedback come in.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on the scope. Tell us what you need on WhatsApp or through the inquiry form and we'll send a clear quote before any work starts.",
  },
  {
    q: "Can I request a custom website?",
    a: "Yes. The packages cover common needs; custom websites, web applications and integrations are quoted separately after we understand your requirements.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We'll review the current site, agree what needs to change, and quote the redesign based on its size and scope.",
  },
  {
    q: "Can I update the website myself?",
    a: "If you want to manage content yourself, tell us early. We can build an editable setup when the project calls for it — it's agreed as part of the scope.",
  },
  {
    q: "Are domain and hosting included?",
    a: "Yes. Every package includes a domain and hosting for one year, plus SSL.",
  },
  {
    q: "Do you provide maintenance?",
    a: "Yes. Every package includes a 30-day warranty, and ongoing monthly maintenance is available afterwards.",
  },
  {
    q: "Can you integrate payment systems?",
    a: "Yes. The Premium package includes a booking or shop flow with online payment. Other payment integrations are scoped per project.",
  },
  {
    q: "How does the payment process work?",
    a: "Work begins after the scope is agreed and a deposit (typically 50%) is paid. The remaining balance is due before final delivery or launch. Full details are in our Terms of Service.",
  },
];

export const contact = {
  heading: "Let's build something useful.",
  copy: "Have a project in mind? Tell us what you need. We'll help determine the right solution.",
  projectTypes: [
    "Landing page",
    "Company profile",
    "E-commerce",
    "Web application",
    "Website redesign",
    "Custom digital solution",
    "Other",
  ],
};
