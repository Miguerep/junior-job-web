"use client";

import Link from "next/link";
import { categories } from "@/data/categories";

export default function CategoryGrid() {
  return (
    <section className="py-20 px-8" style={{ backgroundColor: "var(--color-surface-bright)" }}>
      <div className="mx-auto" style={{ maxWidth: "1280px" }}>
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2
              className="font-headline font-semibold mb-1"
              style={{
                color: "var(--color-on-background)",
                fontSize: "32px",
                lineHeight: "1.2",
                letterSpacing: "-0.01em",
              }}
            >
              Trending Categories
            </h2>
            <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
              Explore roles across in-demand industries.
            </p>
          </div>
          <Link
            href="/jobs"
            className="hidden md:flex items-center text-xs font-headline font-bold uppercase tracking-widest transition-opacity hover:opacity-70"
            style={{ color: "var(--color-primary)" }}
          >
            View all
            <span className="material-symbols-outlined ml-1" style={{ fontSize: "18px" }}>arrow_forward</span>
          </Link>
        </div>

        {/* 4-column grid (2 on mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.slice(0, 4).map((cat) => (
            <Link
              key={cat.id}
              href={`/jobs?query=${cat.id}`}
              className="group flex flex-col items-center p-6 transition-all"
              style={{
                backgroundColor: "var(--color-surface-container)",
                border: "1px solid var(--color-outline-variant)",
                borderRadius: "var(--radius-lg)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--color-primary-container)";
                el.style.boxShadow = "0 0 15px rgba(118,221,117,0.1)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--color-outline-variant)";
                el.style.boxShadow = "none";
              }}
            >
              <div
                className="w-16 h-16 flex items-center justify-center mb-6 transition-colors"
                style={{
                  backgroundColor: "var(--color-surface-container-high)",
                  border: "1px solid var(--color-outline-variant)",
                  borderRadius: "var(--radius)",
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "32px", color: "var(--color-primary)" }}
                >
                  {cat.icon}
                </span>
              </div>
              <h3
                className="font-headline font-bold text-lg mb-1"
                style={{ color: "var(--color-on-background)" }}
              >
                {cat.name}
              </h3>
              <p className="text-sm font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
                {cat.count.toLocaleString()} jobs
              </p>
            </Link>
          ))}
        </div>

        {/* Mobile "view all" */}
        <Link
          href="/jobs"
          className="mt-6 md:hidden flex justify-center items-center text-xs font-headline font-bold uppercase tracking-widest w-full"
          style={{ color: "var(--color-primary)" }}
        >
          View all categories
          <span className="material-symbols-outlined ml-1" style={{ fontSize: "18px" }}>arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}
