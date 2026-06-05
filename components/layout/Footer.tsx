"use client";

import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/help", label: "Help Center" },
];

export default function Footer() {
  return (
    <footer
      className="w-full border-t mt-auto"
      style={{
        backgroundColor: "var(--color-surface-container-lowest)",
        borderColor: "var(--color-outline-variant)",
      }}
    >
      <div
        className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 mx-auto gap-4"
        style={{ maxWidth: "1280px" }}
      >
        <div
          className="text-lg font-bold font-headline tracking-tight"
          style={{ color: "var(--color-primary)" }}
        >
          &gt;_ TECH_TERMINAL
        </div>

        <nav className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm transition-all"
              style={{ color: "var(--color-on-surface-variant)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--color-primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--color-on-surface-variant)";
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
          © 2024 TECH_TERMINAL. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
