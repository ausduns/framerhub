import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { ToolCard } from "@/components/ui/tool-card";
import { TemplateCard } from "@/components/ui/template-card";
import { ComponentCard } from "@/components/ui/component-card";
import { InspirationCard } from "@/components/ui/inspiration-card";
import {
  siteConfig,
  tools,
  templates,
  componentsList,
  inspirations,
  promoStats,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
        <div className="container-main relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Hero text */}
            <div className="max-w-xl">
              <h1 className="text-[40px] md:text-[50px] lg:text-[56px] font-bold font-heading leading-[1.08] text-text-primary-light dark:text-text-primary-dark mb-6">
                {siteConfig.heroHeading}
              </h1>
              <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark mb-10 leading-relaxed">
                {siteConfig.heroSubtext}
              </p>
              <Link
                href={siteConfig.heroCTALink}
                className="btn-primary text-base px-8 py-3.5"
              >
                {siteConfig.heroCTA}
              </Link>
            </div>

            {/* Right: Hero illustration */}
            <div className="relative flex items-center justify-center">
              <img
                src={siteConfig.heroImage}
                alt="FramerHub hero illustration"
                className="w-full h-auto max-w-[540px]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Today's Featured Tools */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <SectionHeader
            title="Today's Featured Tools"
            browseAllHref="/toolbox"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.slice(0, 8).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* Framer Website Templates */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <SectionHeader
            title="Framer Website Templates"
            browseAllHref="/templates"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {templates.slice(0, 4).map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Component Library */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <SectionHeader
            title="Our Component Library"
            browseAllHref="/components"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {componentsList.slice(0, 8).map((component) => (
              <ComponentCard key={component.id} component={component} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Get Inspired by Designers Work */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <SectionHeader
            title="Top Get Inspired by Designers Work"
            browseAllHref="/inspiration"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {inspirations.map((inspiration) => (
              <InspirationCard key={inspiration.id} inspiration={inspiration} />
            ))}
          </div>
        </div>
      </section>

      {/* One Membership with Unlimited Access */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <div className="rounded-[30px] relative overflow-hidden bg-gradient-to-br from-accent to-[#6C5CE7]">
            {/* Background image */}
            <img
              src={siteConfig.membershipBannerImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-20"
              loading="lazy"
            />
            <div className="relative z-10 p-10 md:p-16 max-w-2xl">
              <p className="text-sm font-medium text-white/80 mb-3 uppercase tracking-wide">
                A Next Level Framer Library
              </p>
              <h2 className="text-[32px] md:text-[42px] font-bold font-heading text-white mb-4 leading-tight">
                One Membership with Unlimited Access
              </h2>
              <p className="text-white/80 text-base mb-8 max-w-lg leading-relaxed">
                {siteConfig.tagline}
              </p>
              <Link
                href="/membership"
                className="inline-flex items-center justify-center bg-white text-accent font-semibold px-8 py-3.5 rounded-[43px] hover:bg-white/90 transition-colors"
              >
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Promo Banner - Framify */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-[28px] md:text-[36px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-3">
              Access 1k+ Premium Framer Sections &amp; Components!
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
              Explore the full collection of premium Framer resources at Framify.design
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
              {[
                { value: promoStats.sections, label: "Sections" },
                { value: promoStats.pages, label: "Prebuilt Pages" },
                { value: promoStats.components, label: "Components" },
                { value: promoStats.templates, label: "Templates" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold font-heading text-accent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://framify.design"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Explore Full Collection
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
