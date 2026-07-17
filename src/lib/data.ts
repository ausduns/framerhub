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

const IMG = "https://framerusercontent.com/images";

export const siteConfig = {
  name: "FramerHub",
  tagline:
    "We pride ourselves on offering a diverse array of top-tier resources tailored to meet the dynamic needs of modern designers like you.",
  description:
    "Our latest updates reflect our commitment to providing you with the most comprehensive and user-friendly template experience possible.",
  logo: `${IMG}/4nIr0sRIEnBCmU8NosmSU8sAZ18.jpg`,
  heroHeading: "The Ultimate Framer Template Library",
  heroSubtext:
    "We pride ourselves on offering a diverse array of top-tier resources tailored to meet the dynamic needs of modern designers like you.",
  heroCTA: "Explore Our Templates",
  heroCTALink: "/templates",
  heroImage: `${IMG}/nwATu3KSSN40wUlHiBAs3gcFsM.png`,
  heroDecorations: [
    `${IMG}/RnwoyHuFHvJf0uB0ffZs0Vpkk.png`,
    `${IMG}/yUS3PAC7iSx4vuGlpJ4I9owuZsE.png`,
    `${IMG}/TTPxUQdUQt8tfvBXSdjGuzSvs1o.png`,
    `${IMG}/X3Z06kmJFLXac0cmGTPrkgcCx8.png`,
    `${IMG}/XKtAWHAZqxZF1BFn6dNFk8mLaa8.png`,
  ],
  membershipBannerImage: `${IMG}/iEva1JE0TO1jGe0E0yaEeEwDkCQ.jpg`,
  socialLinks: {
    twitter: "https://twitter.com/framerhub",
    facebook: "https://facebook.com/framerhub",
    instagram: "https://instagram.com/framerhub",
    linkedin: "https://linkedin.com/company/framerhub",
    dribbble: "https://dribbble.com/framerhub",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Toolbox", href: "/toolbox" },
  { label: "Templates", href: "/templates" },
  { label: "Components", href: "/components" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Reviews", href: "/review" },
  { label: "Get Membership", href: "/membership" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Resources",
    links: [
      { label: "Toolbox", href: "/toolbox" },
      { label: "Templates", href: "/templates" },
      { label: "Components", href: "/components" },
      { label: "Inspiration", href: "/inspiration" },
    ],
  },
  {
    title: "Membership",
    links: [
      { label: "Get Membership", href: "/membership" },
      { label: "PRO Templates", href: "/templates" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Get Support", href: "/support" },
      { label: "FAQs", href: "/faq" },
      { label: "Changelog", href: "/changelog" },
      { label: "Product License", href: "/license" },
      { label: "Reviews", href: "/review" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", href: "/signin" },
      { label: "Activate License", href: "/signup" },
      { label: "Reset Password", href: "/reset-password" },
    ],
  },
];

export const tools: Tool[] = [
  {
    id: "framerauth",
    title: "FramerAuth",
    description: "Membership",
    image: `${IMG}/3mkFEMXlhAVBz5EKcK8UBIMmQ.png`,
    imageSecondary: `${IMG}/6163k7cBWxQFp1Sb77jNPHE2g.png`,
    category: "Membership",
    link: "/toolbox/framerauth",
  },
  {
    id: "framer",
    title: "Framer",
    description: "Website Builder",
    image: `${IMG}/9P3p50xwmEQHtCiTF21oAIdAA0.png`,
    imageSecondary: `${IMG}/OmzwKEGcPttCzcnJwgDh9ouuTbE.png`,
    category: "Website Builder",
    link: "/toolbox/framer",
  },
  {
    id: "squarespace",
    title: "Squarespace",
    description: "Website Builder",
    image: `${IMG}/G24QTi0HVAaa4KhyoXoXHOPvyA.png`,
    imageSecondary: `${IMG}/tvnGBhFW2BQtamj8IjLbkEaaS4.png`,
    category: "Website Builder",
    link: "/toolbox/squarespace",
  },
  {
    id: "hubspot",
    title: "Hubspot",
    description: "Marketing",
    image: `${IMG}/wqmiyJICEITMWCMI7rzZykyw.png`,
    imageSecondary: `${IMG}/qnJcOfPYQ906bLIpqOsgImFcUE.png`,
    category: "Marketing",
    link: "/toolbox/hubspot",
  },
  {
    id: "wise",
    title: "Wise",
    description: "Payment",
    image: `${IMG}/JQX4Ok5qfecDsq4c0YOO1uek4.png`,
    imageSecondary: `${IMG}/w8TxsUOkGM43HehJgnoKVuOs.png`,
    category: "Payment",
    link: "/toolbox/wise",
  },
  {
    id: "mailchimp",
    title: "Mailchimp",
    description: "Marketing",
    image: `${IMG}/JzCWbRGKKCZaHaFEHnwlABn7E.png`,
    imageSecondary: `${IMG}/h5MxhCMwd8lUSsQ9oRFiemb3Hg.png`,
    category: "Marketing",
    link: "/toolbox/mailchimp",
  },
  {
    id: "clickup",
    title: "Clickup",
    description: "Productivity",
    image: `${IMG}/gWaCUT6SzhuvQgPwJ2aYM6J2KdM.png`,
    imageSecondary: `${IMG}/uDet1uOeZywFwAYungOfGbbA4.png`,
    category: "Productivity",
    link: "/toolbox/clickup",
  },
  {
    id: "intercom",
    title: "Intercom",
    description: "Support",
    image: `${IMG}/QRbq7eaPyq4GxFb9SPOTBd0gzQ.png`,
    imageSecondary: `${IMG}/0ChVzwstYBVm2TTLjTBWgi56epM.png`,
    category: "Support",
    link: "/toolbox/intercom",
  },
];

export const templates: Template[] = [
  {
    id: "framerx",
    title: "FramerX",
    description: "Multipurpose Framer Portfolio Theme.",
    image: `${IMG}/wvS0CyRJl7OP3cD6YR60DvTwVcU.jpg`,
    category: "Portfolio",
    link: "/templates/framerx",
  },
  {
    id: "buzzy-ad",
    title: "Buzzy Ad",
    description: "Framer Advertising Agency Theme.",
    image: `${IMG}/lFJdr8g8HzKDfb2urvo2URHb11E.jpg`,
    category: "Agency",
    link: "/templates/buzzy-ad",
  },
  {
    id: "secure-web",
    title: "Secure Web",
    description: "Multipurpose Framer Security Theme.",
    image: `${IMG}/RPdkhivIAykaoWE7ibnwcSCMtyQ.jpg`,
    category: "Security",
    link: "/templates/secure-web",
  },
  {
    id: "marketify",
    title: "Marketify",
    description: "Multipurpose Framer Marketing Agency Theme.",
    image: `${IMG}/5uXB2BtkeLwtFkvKD71eTp2Yak.png`,
    category: "Marketing",
    link: "/templates/marketify",
  },
  {
    id: "scriptify",
    title: "Scriptify",
    description: "Multipurpose Framer Writing Theme.",
    image: `${IMG}/cb5EJr69nepeI3jkkrjh3MieE.jpg`,
    category: "Writing",
    link: "/templates/scriptify",
  },
  {
    id: "templify",
    title: "Templify",
    description: "Multipurpose Framer Digital Store Theme.",
    image: `${IMG}/Vvr8dGUUGGdTKQLzcYW1CxgldnY.jpg`,
    category: "Digital Store",
    link: "/templates/templify",
  },
];

export const componentsList: Component[] = [
  {
    id: "testimonial-v1",
    title: "Testimonial v1",
    description: "Showcase customer testimonials with style",
    image: `${IMG}/fyGkK5xh21ioPxHWcECdXMcg4M.jpg`,
    category: "Social Proof",
    link: "/components/testimonial-v1",
  },
  {
    id: "team-v1",
    title: "Team v1",
    description: "Introduce your team members beautifully",
    image: `${IMG}/H0mSf3Ub3cBxZOvzzSwNxjSOU.jpg`,
    category: "About",
    link: "/components/team-v1",
  },
  {
    id: "pricing-v1",
    title: "Pricing v1",
    description: "Display pricing plans clearly",
    image: `${IMG}/hWerU16Bc7tb5coOky1azBW2rQ.jpg`,
    category: "Pricing",
    link: "/components/pricing-v1",
  },
  {
    id: "service",
    title: "Service v1",
    description: "Present your services professionally",
    image: `${IMG}/VLUjxKoAFjCcBFYwNNjmPnQKAY.jpg`,
    category: "Services",
    link: "/components/service",
  },
  {
    id: "portfolio-v1",
    title: "Portfolio v1",
    description: "Show off your best work",
    image: `${IMG}/HZORTPCrnHLrPm5aoFOqWd15TJA.png`,
    category: "Portfolio",
    link: "/components/portfolio-v1",
  },
  {
    id: "footer-v1",
    title: "Footer v1",
    description: "Complete footer with all essential links",
    image: `${IMG}/B1akslGaux7wOYR1zLNA1E9kB60.png`,
    category: "Layout",
    link: "/components/footer-v1",
  },
  {
    id: "feature-v1",
    title: "Feature v1",
    description: "Highlight your product features",
    image: `${IMG}/Wz4RKEjZ1CRSqrm2WAQ3mJZok.png`,
    category: "Features",
    link: "/components/feature-v1",
  },
  {
    id: "faq-v1",
    title: "FAQ v1",
    description: "Answer common questions elegantly",
    image: `${IMG}/aT3ZfeW3WpBFbnnEVpQMbsT9Ugk.png`,
    category: "Support",
    link: "/components/faq-v1",
  },
  {
    id: "contact-v1",
    title: "Contact v1",
    description: "Let visitors reach you easily",
    image: `${IMG}/1p1nKqlYev5C3NLKYQpn7RC1w.png`,
    category: "Contact",
    link: "/components/contact-v1",
  },
  {
    id: "cta-v1",
    title: "CTA v1",
    description: "Drive conversions with compelling CTAs",
    image: `${IMG}/0eSpw4wVCqYc2687TaYxCPddVw.png`,
    category: "Conversion",
    link: "/components/cta-v1",
  },
  {
    id: "about-v1",
    title: "About v1",
    description: "Tell your story effectively",
    image: `${IMG}/6trIWT9dXStMd9hBXhxCP1FIlk.png`,
    category: "About",
    link: "/components/about-v1",
  },
  {
    id: "hero-v1",
    title: "Hero v1",
    description: "Make a strong first impression",
    image: `${IMG}/0pE5ghEYw8HxsXRa4GJwzM3Jhi0.png`,
    category: "Hero",
    link: "/components/hero-v1",
  },
];

export const inspirations: Inspiration[] = [
  {
    id: "web-3-0-redesign",
    title: "Web 3.0 Redesign",
    description: "A modern redesign for the next generation web",
    image: `${IMG}/Ea4ThM1Xq9cKstOLvkCjSpQPaYw.jpg`,
    category: "Web Design",
    link: "/inspiration/web-3-0-redesign",
  },
  {
    id: "celebrate-moment-app",
    title: "Celebrate Moment App",
    description: "App design for celebrating life's moments",
    image: `${IMG}/k7NMC4teBNGu3QJ3dIZTi9HORig.jpg`,
    category: "App Design",
    link: "/inspiration/celebrate-moment-app",
  },
  {
    id: "heart-style",
    title: "Heart Style",
    description: "Beautiful fashion and lifestyle design",
    image: `${IMG}/Y1DRE1r3LoK0OZSwpRlkUJcop0c.jpg`,
    category: "Branding",
    link: "/inspiration/heart-style",
  },
  {
    id: "encountering-jesus",
    title: "Encountering Jesus Sermon",
    description: "Faith-based design with modern aesthetics",
    image: `${IMG}/YFmkiflP0btE0OMEpq5wxjIVE.jpg`,
    category: "Religious",
    link: "/inspiration/lawlink-legal-branding-copy",
  },
  {
    id: "lawlink-legal-branding",
    title: "Lawlink Legal Branding",
    description: "Professional legal brand identity",
    image: `${IMG}/JDe356B5pHElcYo4kccI2zFJI.jpg`,
    category: "Branding",
    link: "/inspiration/lawlink-legal-branding",
  },
  {
    id: "c-o-branding",
    title: "C+O Branding",
    description: "Clean and modern brand identity design",
    image: `${IMG}/grCFN3KdlgNfQqMadEHv2iW7gU.jpg`,
    category: "Branding",
    link: "/inspiration/c-o-branding",
  },
  {
    id: "software-developer-agency",
    title: "Software Developer Agency",
    description: "Agency website for software developers",
    image: `${IMG}/L9sxYqm1tVHPjKXEw1QAoYosgU.jpg`,
    category: "Agency",
    link: "/inspiration/software-developer-agency-website",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    description: "Property showcase design for real estate",
    image: `${IMG}/y240T4WAaVQbCzXJWC4WCPpaTR8.jpg`,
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
      "FramerHub has become my go-to platform for finding inspiration and resources. The quality of templates surpasses any other platform I've tried. The frequent updates and new releases keep me coming back for more. The support team is incredibly responsive and helpful.",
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
      "Yes! We offer both monthly and annual subscription plans. The monthly plan is $29/month, and the annual plan is $199/year (which works out to about $16.58/month). Both plans give you unlimited access to all components, templates, and future updates.",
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
