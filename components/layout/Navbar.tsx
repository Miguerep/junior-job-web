"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/jobs", label: "Find Jobs" },
  { href: "/companies", label: "Companies" },
  { href: "/salaries", label: "Salaries" },
  { href: "/post-job", label: "Post a Job" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: "var(--color-surface-container-lowest)",
        borderColor: "var(--color-outline-variant)",
      }}
    >
      <div
        className="flex justify-between items-center w-full px-6 py-3 mx-auto"
        style={{ maxWidth: "1280px" }}
      >
        {/* Brand */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight font-headline transition-opacity hover:opacity-80"
            style={{ color: "var(--color-primary)" }}
          >
            &gt;_ TECH_TERMINAL
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium transition-all duration-200 font-headline"
                  style={{
                    color: isActive
                      ? "var(--color-primary)"
                      : "var(--color-on-surface-variant)",
                    borderBottom: isActive ? "2px solid var(--color-primary)" : "2px solid transparent",
                    paddingBottom: "2px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--color-primary)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--color-on-surface-variant)";
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <button
              className="transition-colors p-1 rounded"
              style={{ color: "var(--color-on-surface-variant)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-on-surface-variant)")}
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>notifications</span>
            </button>
            <Link
              href="/dashboard"
              className="transition-colors p-1 rounded"
              style={{ color: pathname === "/dashboard" ? "var(--color-primary)" : "var(--color-on-surface-variant)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
              onMouseLeave={(e) => {
                if (pathname !== "/dashboard") e.currentTarget.style.color = "var(--color-on-surface-variant)";
              }}
              aria-label="Dashboard"
            >
              <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>account_circle</span>
            </Link>
          </div>

          <button
            className="font-headline text-xs font-bold uppercase tracking-widest px-4 py-2 rounded transition-all active:scale-95"
            style={{
              border: "1px solid var(--color-primary-container)",
              backgroundColor: "var(--color-primary-container)",
              color: "var(--color-on-primary-container)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-primary)";
              (e.currentTarget as HTMLElement).style.color = "var(--color-on-primary)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-primary-container)";
              (e.currentTarget as HTMLElement).style.color = "var(--color-on-primary-container)";
            }}
          >
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}
