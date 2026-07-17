import {
  Tool,
  Template,
  Component,
  Inspiration,
  Testimonial,
  FAQItem,
  ChangelogEntry,
  FooterColumn,
} from "./types";

export const siteConfig = {
  name: "FramerHub",
  tagline:
    "We pride ourselves on offering a diverse array of top-tier resources tailored to the needs of designers and developers.",
  description:
    "Our latest updates reflect our commitment to providing you with the most comprehensive and user-friendly template experience possible.",
  logo: "https://framerusercontent.com/images/4nIr0sRIEnBCmU8NosmSU8sAZ18.jpg",
  heroHeading: "The Ultimate Framer Template Library",
  heroSubtext:
    "We pride ourselves on offering a diverse array of top-tier resources tailored to the needs of designers and developers.",
  heroCTA: "Explore Our Templates",
  heroCTALink: "/templates",
  socialLinks: {
    twitter: "https://twitter.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    dribbble: "https://dribbble.com",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Toolbox", href: "/toolbox" },
  { label: "Templates", href: "/templates" },
  { label: "Components", href: "/components" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Review", href: "/review" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/" },
      { label: "Contact Us", href: "/support" },
      { label: "Our Team", href: "/" },
      { label: "Careers", href: "/" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Templates", href: "/templates" },
      { label: "Components", href: "/components" },
      { label: "Toolbox", href: "/toolbox" },
      { label: "Inspiration", href: "/inspiration" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", href: "/signin" },
      { label: "Sign Up", href: "/signup" },
      { label: "Reset Password", href: "/reset-password" },
      { label: "Membership", href: "/membership" },
    ],
  },
];

export const tools: Tool[] = [
  {
    id: "framerauth",
    title: "FramerAuth Membership",
    description: "Create Member-Only Content In Framer",
    icon: "🔐",
    category: "Membership",
    link: "/toolbox/framerauth",
  },
  {
    id: "framer",
    title: "Framer Website Builder",
    description: "Framer is where teams design and publish stunning sites.",
    icon: "🎨",
    category: "Website Builder",
    link: "/toolbox/framer",
  },
  {
    id: "squarespace",
    title: "Squarespace Website Builder",
    description: "Choose a website template and start your free trial today.",
    icon: "⬜",
    category: "Website Builder",
    link: "/toolbox/squarespace",
  },
  {
    id: "hubspot",
    title: "Hubspot Marketing",
    description: "HubSpot's CRM platform you need to grow your business.",
    icon: "🟠",
    category: "Marketing",
    link: "/toolbox/hubspot",
  },
  {
    id: "wise",
    title: "Wise Payment",
    description:
      "Send money to family, and pay bills big and small from the US.",
    icon: "💚",
    category: "Payment",
    link: "/toolbox/wise",
  },
  {
    id: "mailchimp",
    title: "Mailchimp Marketing",
    description: "Use real-time behavior data and AI to convert.",
    icon: "📧",
    category: "Marketing",
    link: "/toolbox/mailchimp",
  },
  {
    id: "clickup",
    title: "Clickup Productivity",
    description: "With ClickUp™, Manage Everything In One Platform.",
    icon: "✅",
    category: "Productivity",
    link: "/toolbox/clickup",
  },
  {
    id: "intercom",
    title: "Intercom Support",
    description: "Intercom is the complete AI-first customer service solution.",
    icon: "💬",
    category: "Support",
    link: "/toolbox/intercom",
  },
  {
    id: "slack",
    title: "Slack Collaboration",
    description: "Slack is a new way to communicate with your team.",
    icon: "💜",
    category: "Collaboration",
    link: "/toolbox/slack",
  },
  {
    id: "shopify",
    title: "Shopify Website Builder",
    description: "Try Shopify free and start a business or grow an existing one.",
    icon: "🛒",
    category: "Website Builder",
    link: "/toolbox/shopify",
  },
];

export const templates: Template[] = [
  {
    id: "framerx",
    title: "FramerX",
    description: "Multipurpose Framer Portfolio Theme",
    image: "https://framerusercontent.com/images/placeholder-template-1.jpg",
    category: "Portfolio",
    link: "/templates/framerx",
  },
  {
    id: "buzzy-ad",
    title: "Buzzy Ad",
    description: "Framer Advertising Agency Theme",
    image: "https://framerusercontent.com/images/placeholder-template-2.jpg",
    category: "Agency",
    link: "/templates/buzzy-ad",
  },
  {
    id: "secure-web",
    title: "Secure Web",
    description: "Multipurpose Framer Security Theme",
    image: "https://framerusercontent.com/images/placeholder-template-3.jpg",
    category: "Security",
    link: "/templates/secure-web",
  },
  {
    id: "marketify",
    title: "Marketify",
    description: "Multipurpose Framer Marketing Agency Theme",
    image: "https://framerusercontent.com/images/placeholder-template-4.jpg",
    category: "Marketing",
    link: "/templates/marketify",
  },
  {
    id: "scriptify",
    title: "Scriptify",
    description: "Multipurpose Framer Writing Theme",
    image: "https://framerusercontent.com/images/placeholder-template-5.jpg",
    category: "Writing",
    link: "/templates/scriptify",
  },
  {
    id: "templify",
    title: "Templify",
    description: "Multipurpose Framer Digital Store Theme",
    image: "https://framerusercontent.com/images/placeholder-template-6.jpg",
    category: "Digital Store",
    link: "/templates/templify",
  },
];

export const componentsList: Component[] = [
  {
    id: "testimonial-v1",
    title: "Testimonial v1",
    description: "Showcase customer testimonials with style",
    image: "https://framerusercontent.com/images/placeholder-comp-1.jpg",
    category: "Social Proof",
    link: "/components/testimonial-v1",
  },
  {
    id: "team-v1",
    title: "Team v1",
    description: "Introduce your team members beautifully",
    image: "https://framerusercontent.com/images/placeholder-comp-2.jpg",
    category: "About",
    link: "/components/team-v1",
  },
  {
    id: "pricing-v1",
    title: "Pricing v1",
    description: "Display pricing plans clearly",
    image: "https://framerusercontent.com/images/placeholder-comp-3.jpg",
    category: "Pricing",
    link: "/components/pricing-v1",
  },
  {
    id: "service",
    title: "Service v1",
    description: "Present your services professionally",
    image: "https://framerusercontent.com/images/placeholder-comp-4.jpg",
    category: "Services",
    link: "/components/service",
  },
  {
    id: "portfolio-v1",
    title: "Portfolio v1",
    description: "Show off your best work",
    image: "https://framerusercontent.com/images/placeholder-comp-5.jpg",
    category: "Portfolio",
    link: "/components/portfolio-v1",
  },
  {
    id: "footer-v1",
    title: "Footer v1",
    description: "Complete footer with all essential links",
    image: "https://framerusercontent.com/images/placeholder-comp-6.jpg",
    category: "Layout",
    link: "/components/footer-v1",
  },
  {
    id: "feature-v1",
    title: "Feature v1",
    description: "Highlight your product features",
    image: "https://framerusercontent.com/images/placeholder-comp-7.jpg",
    category: "Features",
    link: "/components/feature-v1",
  },
  {
    id: "faq-v1",
    title: "FAQ v1",
    description: "Answer common questions elegantly",
    image: "https://framerusercontent.com/images/placeholder-comp-8.jpg",
    category: "Support",
    link: "/components/faq-v1",
  },
  {
    id: "contact-v1",
    title: "Contact v1",
    description: "Let visitors reach you easily",
    image: "https://framerusercontent.com/images/placeholder-comp-9.jpg",
    category: "Contact",
    link: "/components/contact-v1",
  },
  {
    id: "cta-v1",
    title: "CTA v1",
    description: "Drive conversions with compelling CTAs",
    image: "https://framerusercontent.com/images/placeholder-comp-10.jpg",
    category: "Conversion",
    link: "/components/cta-v1",
  },
  {
    id: "about-v1",
    title: "About v1",
    description: "Tell your story effectively",
    image: "https://framerusercontent.com/images/placeholder-comp-11.jpg",
    category: "About",
    link: "/components/about-v1",
  },
  {
    id: "hero-v1",
    title: "Hero v1",
    description: "Make a strong first impression",
    image: "https://framerusercontent.com/images/placeholder-comp-12.jpg",
    category: "Hero",
    link: "/components/hero-v1",
  },
];

export const inspirations: Inspiration[] = [
  {
    id: "web-3-0-redesign",
    title: "Web 3.0 Redesign",
    description: "A modern redesign for the next generation web",
    image: "https://framerusercontent.com/images/placeholder-insp-1.jpg",
    category: "Web Design",
    link: "/inspiration/web-3-0-redesign",
  },
  {
    id: "celebrate-moment-app",
    title: "Celebrate Moment App",
    description: "App design for celebrating life's moments",
    image: "https://framerusercontent.com/images/placeholder-insp-2.jpg",
    category: "App Design",
    link: "/inspiration/celebrate-moment-app",
  },
  {
    id: "heart-style",
    title: "Heart Style",
    description: "Beautiful fashion and lifestyle design",
    image: "https://framerusercontent.com/images/placeholder-insp-3.jpg",
    category: "Branding",
    link: "/inspiration/heart-style",
  },
  {
    id: "encountering-jesus",
    title: "Encountering Jesus Sermon",
    description: "Faith-based design with modern aesthetics",
    image: "https://framerusercontent.com/images/placeholder-insp-4.jpg",
    category: "Religious",
    link: "/inspiration/lawlink-legal-branding-copy",
  },
  {
    id: "lawlink-legal-branding",
    title: "Lawlink Legal Branding",
    description: "Professional legal brand identity",
    image: "https://framerusercontent.com/images/placeholder-insp-5.jpg",
    category: "Branding",
    link: "/inspiration/lawlink-legal-branding",
  },
  {
    id: "c-o-branding",
    title: "C+O Branding",
    description: "Clean and modern brand identity design",
    image: "https://framerusercontent.com/images/placeholder-insp-6.jpg",
    category: "Branding",
    link: "/inspiration/c-o-branding",
  },
  {
    id: "software-developer-agency",
    title: "Software Developer Agency",
    description: "Agency website for software developers",
    image: "https://framerusercontent.com/images/placeholder-insp-7.jpg",
    category: "Agency",
    link: "/inspiration/software-developer-agency-website",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    description: "Property showcase design for real estate",
    image: "https://framerusercontent.com/images/placeholder-insp-8.jpg",
    category: "Real Estate",
    link: "/inspiration/real-estate",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "benjamin",
    name: "Benjamin",
    role: "Website Designer",
    company: "",
    quote:
      "FramerHub has been an invaluable resource for me as a designer. The collection of templates and components has saved me countless hours of work. I highly recommend it to anyone looking to streamline their design workflow.",
    avatar: "",
  },
  {
    id: "martin-1",
    name: "Martin Saw",
    role: "Founder",
    company: "Framify.co",
    quote:
      "The intuitive interface and comprehensive documentation helped me quickly grasp the fundamentals of Framer and start creating stunning prototypes. I'm grateful for the supportive community.",
    avatar: "",
  },
  {
    id: "martin-2",
    name: "Martin Saw",
    role: "Founder",
    company: "Framify.co",
    quote:
      "FramerHub has become my go-to platform for finding inspiration and resources. The quality of templates surpasses any other platform I've tried. The frequent updates and new releases keep me coming back for more. The support team is incredibly responsive and helpful. It's helped me stay ahead of the curve in an ever-evolving industry.",
    avatar: "",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "What website components do you offer for sale?",
    answer:
      "We offer a wide range of Framer components including testimonials, team sections, pricing tables, service showcases, portfolios, footers, feature sections, FAQs, contact forms, CTAs, about sections, and hero sections. Each component is meticulously crafted and ready to copy-paste into your Framer projects.",
  },
  {
    question: "How can I use the Premium Sites from FramerHub?",
    answer:
      "Premium sites from FramerHub can be used by remixing them into your Framer account. Once purchased, you'll get access to the template which you can customize to fit your brand. All templates come with comprehensive documentation to help you get started quickly.",
  },
  {
    question: "How do I use Sections and Components from FramerHub?",
    answer:
      "Using our sections and components is simple — just copy and paste them directly into your Framer project. No coding knowledge is required. Each component is designed to be modular and easily customizable to match your brand's look and feel.",
  },
  {
    question: "What payment methods does FramerHub accept?",
    answer:
      "FramerHub accepts all major credit cards (Visa, Mastercard, American Express), PayPal, and various local payment methods depending on your region. All payments are processed securely through our payment partner Lemon Squeezy.",
  },
  {
    question: "Is there a subscription plan for accessing FramerHub templates?",
    answer:
      "Yes! We offer both monthly and annual subscription plans. The monthly plan is $29/month, and the annual plan is $199/year (which works out to about $16.58/month — saving you 5 months of fees). Both plans give you unlimited access to all components, templates, and future updates.",
  },
];

export const changelogEntries: ChangelogEntry[] = [
  {
    version: "Version 1.5",
    date: "July 2023",
    postedDate: "Jul 8, 2023",
    intro:
      "Our community-driven platform for sharing templates has grown tremendously, and we're excited to announce localization support for global designers.",
    points: [
      "Mobile app launch for browsing and downloading templates on-the-go",
      "User-generated content via community template sharing",
      "Multi-language localization support for global designers",
      "Advanced design customization tools for tailored templates",
      "Influencer collaboration for curated themed collections",
    ],
    outro:
      "We remain committed to customization and providing advanced design tools for tailoring templates to your exact specifications.",
    link: "/changelog/version-1-5",
  },
  {
    version: "Version 1.4",
    date: "June 2023",
    postedDate: "Jun 8, 2023",
    intro:
      "Our community-driven platform for sharing templates has grown tremendously, and we're excited to announce localization support for global designers.",
    points: [
      "Holiday-themed template series for seasonal campaigns",
      "Subscription model for premium template bundles",
      "Enhanced search with advanced filters for faster discovery",
      "Interactive template preview demos before purchase",
      "Cross-device and cross-platform compatibility testing",
    ],
    outro:
      "We remain committed to customization and providing advanced design tools for tailoring templates to your exact specifications.",
    link: "/changelog/version-1-4",
  },
  {
    version: "Version 1.3",
    date: "May 2023",
    postedDate: "May 8, 2023",
    intro:
      "Our community-driven platform for sharing templates has grown tremendously, and we're excited to announce localization support for global designers.",
    points: [
      "Exclusive premium templates created with leading designers",
      "Framer Motion animation support in select templates",
      "Responsive design features in Figma templates",
      "Better template preview visualization before download",
      "User feedback system for prioritizing future updates",
    ],
    outro:
      "We remain committed to customization and providing advanced design tools for tailoring templates to your exact specifications.",
    link: "/changelog/version-1-3",
  },
  {
    version: "Version 1.2",
    date: "April 2023",
    postedDate: "Apr 8, 2023",
    intro:
      "Our community-driven platform for sharing templates has grown tremendously, and we're excited to announce localization support for global designers.",
    points: [
      "New Framer X category for advanced prototyping",
      "20 new Figma UI elements and design assets added",
      "Customizable color schemes per user request",
      "Streamlined template navigation for easier browsing",
      "Optimized template loading times for better performance",
    ],
    outro:
      "We remain committed to customization and providing advanced design tools for tailoring templates to your exact specifications.",
    link: "/changelog/version-1-2",
  },
  {
    version: "Version 1.1",
    date: "March 2023",
    postedDate: "Mar 8, 2023",
    intro:
      "Our community-driven platform for sharing templates has grown tremendously, and we're excited to announce localization support for global designers.",
    points: [
      "10 new Figma templates added to the library",
      "Improved Framer version compatibility across all templates",
      "Enhanced documentation and video tutorials",
      "Minor bug fixes and performance improvements",
      "Updated licensing terms for commercial flexibility",
    ],
    outro:
      "We remain committed to customization and providing advanced design tools for tailoring templates to your exact specifications.",
    link: "/changelog/version-1-1",
  },
];

export const promoStats = {
  sections: "705+",
  pages: "100+",
  components: "180+",
  templates: "13+",
};
