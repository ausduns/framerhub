import Link from "next/link";
import { footerColumns, siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-surface-light dark:bg-surface-dark border-t border-divider-light dark:border-divider-dark">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <img
                src="https://framerusercontent.com/images/4nIr0sRIEnBCmU8NosmSU8sAZ18.jpg"
                alt="FramerHub"
                className="h-8 w-auto rounded"
              />
            </Link>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm leading-relaxed mb-6 max-w-sm">
              {siteConfig.tagline}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {["twitter", "facebook", "instagram", "linkedin", "dribbble"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-9 h-9 rounded-full flex items-center justify-center border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] bg-secondary-light dark:bg-secondary-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-[#e8e8e8] dark:hover:bg-[#3a3a3a] transition-colors"
                    aria-label={social}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </a>
                )
              )}
            </div>
          </div>

          {/* Link Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-semibold text-sm mb-4 text-text-primary-light dark:text-text-primary-dark">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom - Newsletter + Copyright */}
        <div className="mt-12 pt-8 border-t border-divider-light dark:border-divider-dark">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Newsletter */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark whitespace-nowrap">
                Subscribe to newsletter
              </span>
              <div className="flex items-center gap-2 flex-1 md:flex-initial">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input-field max-w-[240px]"
                />
                <button className="btn-primary text-sm whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
            {/* Copyright */}
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
              © {new Date().getFullYear()} FramerHub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
