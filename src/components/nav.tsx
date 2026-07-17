"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { navLinks } from "@/lib/data";

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-bg-light/95 dark:bg-bg-dark/95 backdrop-blur-sm border-b border-divider-light dark:border-divider-dark">
      <div className="container-main">
        <div className="flex items-center justify-between h-[65px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="https://framerusercontent.com/images/4nIr0sRIEnBCmU8NosmSU8sAZ18.jpg"
              alt="FramerHub"
              className="h-8 w-auto rounded"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-accent"
                    : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button className="w-9 h-9 rounded-full flex items-center justify-center border border-[rgba(0,0,0,0.15)] dark:border-[rgba(255,255,255,0.15)] bg-secondary-light dark:bg-secondary-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-[#e8e8e8] dark:hover:bg-[#3a3a3a] transition-colors">
              <Search className="w-4 h-4" />
            </button>

            {/* User */}
            <button className="w-9 h-9 rounded-full flex items-center justify-center border border-[rgba(0,0,0,0.15)] dark:border-[rgba(255,255,255,0.15)] bg-secondary-light dark:bg-secondary-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-[#e8e8e8] dark:hover:bg-[#3a3a3a] transition-colors">
              <User className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-2 ml-1">
              <Link href="/signin" className="btn-secondary text-sm">
                Sign In
              </Link>
              <Link href="/membership" className="btn-primary text-sm">
                Subscribe Now
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden ml-1 w-9 h-9 flex flex-col items-center justify-center rounded-full"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <>
                  <span className="hamburger-line" />
                  <span className="hamburger-line" />
                  <span className="hamburger-line" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-divider-light dark:border-divider-dark py-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-[10px] text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-accent bg-accent/5"
                      : "text-text-secondary-light dark:text-text-secondary-dark hover:bg-accent/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 px-4 mt-3 pb-2">
                <Link
                  href="/signin"
                  className="btn-secondary text-sm flex-1 text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/membership"
                  className="btn-primary text-sm flex-1 text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Subscribe Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
