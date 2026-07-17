import Link from "next/link";
import { Check } from "lucide-react";

const features = [
  "Over 1460+ Components",
  "Includes all future updates",
  "Copy and paste to use",
  "15+ code overrides",
  "No coding knowledge needed",
];

export default function MembershipPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-[36px] md:text-[50px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
              Unlock All PRO Components
            </h1>
            <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto mb-6">
              Our templates and components are meticulously crafted to streamline your workflow,
              emphasizing innovation and user experience.
            </p>
            <div className="inline-flex items-center gap-3 text-text-secondary-light dark:text-text-secondary-dark">
              <div className="w-8 h-8 rounded-full bg-accent/10 dark:bg-accent-dark flex items-center justify-center text-accent font-bold text-xs">
                MS
              </div>
              <p className="text-sm italic">
                &ldquo;FramerHub never disappoints. It&apos;s truly a designer&apos;s
                paradise!&rdquo; — Martin Saw, Framify.co
              </p>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Monthly */}
            <div className="card-custom p-8 text-center">
              <h3 className="font-heading font-bold text-xl text-text-primary-light dark:text-text-primary-dark mb-2">
                Monthly
              </h3>
              <div className="text-5xl font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
                $29
              </div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-6">
                per month
              </p>
              <Link
                href="https://framerhub.lemonsqueezy.com/checkout"
                className="btn-primary w-full py-3"
              >
                Get A 7-Day Free Trial
              </Link>
            </div>

            {/* Annual */}
            <div className="card-custom p-8 text-center relative border-accent border-2">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-4 py-1 rounded-[20px]">
                Best Value
              </span>
              <h3 className="font-heading font-bold text-xl text-text-primary-light dark:text-text-primary-dark mb-2">
                Annual
              </h3>
              <div className="text-5xl font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-1">
                $199
              </div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-1">
                per year
              </p>
              <p className="text-xs text-accent font-medium mb-6">
                ~$16.58/month — Annual - 5 months FREE
              </p>
              <Link
                href="https://framerhub.lemonsqueezy.com/checkout"
                className="btn-primary w-full py-3"
              >
                Get A 7-Day Free Trial
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="card-custom p-8 max-w-lg mx-auto">
            <h3 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-6 text-center">
              What&apos;s Included
            </h3>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-center text-xs text-text-secondary-light dark:text-text-secondary-dark mt-8">
            Trusted by Over 1500+ Global Companies
          </p>
        </div>
      </div>
    </section>
  );
}
