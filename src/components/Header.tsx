"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Services", href: "/#services" },
  { name: "Service area", href: "/#area" },
  { name: "About", href: "/#about" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggle?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  const solid = isScrolled || isMenuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid
            ? "bg-ink/95 backdrop-blur border-b border-rule"
            : "bg-transparent border-b border-transparent"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav
          className="shell flex h-18 items-center justify-between gap-6"
          aria-label="Main"
        >
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/logo-icon.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9"
              priority
            />
            <span
              className="text-[0.95rem] font-semibold leading-tight text-plaster"
              style={{ fontVariationSettings: '"wdth" 118' }}
            >
              Gold Heart
              <span
                className="block text-[0.75rem] font-normal text-sand"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Construction
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[0.95rem] text-plaster transition-colors hover:text-copper"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/#contact" className="btn min-h-11 px-5 text-[0.95rem]">
              Get a free quote
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="-mr-2 flex h-11 items-center gap-2 px-2 text-[0.95rem] text-plaster lg:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? "Close" : "Menu"}
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${
                  isMenuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${
                  isMenuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-x-0 bottom-0 top-[calc(4.5rem+env(safe-area-inset-top))] z-40 overflow-y-auto bg-ink lg:hidden"
        >
          <div className="shell flex min-h-full flex-col pb-10 pt-6">
            <ul className="border-t border-rule">
              {navLinks.map((link) => (
                <li key={link.name} className="border-b border-rule">
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="type-h2 block py-5 text-plaster"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              onClick={() => setIsMenuOpen(false)}
              className="btn mt-8 w-full"
            >
              Get a free quote
            </Link>
            <a
              href="mailto:info@goldheartconstruction.com"
              className="link-quiet mt-6 self-start text-sand"
            >
              info@goldheartconstruction.com
            </a>
          </div>
        </div>
      )}
    </>
  );
}
