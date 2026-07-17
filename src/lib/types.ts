export interface Tool {
  id: string;
  title: string;
  description: string;
  image: string;
  imageSecondary: string;
  category: string;
  link: string;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  link: string;
}

export interface Component {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  link: string;
}

export interface Inspiration {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  link: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  postedDate: string;
  intro: string;
  points: string[];
  outro: string;
  link: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
