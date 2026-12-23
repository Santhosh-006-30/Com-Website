"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "./Button";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-void/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        >
          <img
            src="/images/logo.png"
            alt="ARSUS Solutions & Services"
            width={132}
            height={40}
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => {
            if (item.children) {
              const isActive =
                pathname === "/it-services/" || pathname === "/bpo-kpo/";
              return (
                <div key={item.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-blue bg-deck"
                        : "text-mute hover:text-ink hover:bg-deck/60"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-0 mt-2 w-64 rounded-2xl border border-line bg-deck p-2 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block rounded-xl p-3 transition-colors ${
                            pathname === child.href
                              ? "bg-blue/15 text-ink"
                              : "hover:bg-void/60 text-ink"
                          }`}
                        >
                          <div className="text-sm font-semibold">{child.label}</div>
                          <div className="mt-0.5 text-xs text-mute">
                            {child.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue bg-deck"
                    : "text-mute hover:text-ink hover:bg-deck/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button href={siteConfig.cta.href} variant="primary">
            {siteConfig.cta.label}
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-line bg-deck p-2.5 text-ink hover:border-blue lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-line bg-void px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="py-1">
                    <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-mute">
                      {item.label}
                    </div>
                    <div className="ml-2 flex flex-col gap-1 border-l border-line pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`rounded-xl px-3 py-2.5 text-sm font-medium ${
                            pathname === child.href
                              ? "bg-deck text-blue"
                              : "text-ink hover:bg-deck/60"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium ${
                    pathname === item.href
                      ? "bg-deck text-blue"
                      : "text-ink hover:bg-deck/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-3 border-t border-line">
              <Button href={siteConfig.cta.href} variant="primary" className="w-full">
                {siteConfig.cta.label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
