"use client";

import Link from "next/link";
import { Application } from "@/types";

const mockApplications: Application[] = [
  { id: "1", jobTitle: "Senior UX Designer", company: "TechCorp Inc.", location: "San Francisco, CA", status: "UNDER_REVIEW", appliedDaysAgo: 2, companyInitial: "T" },
  { id: "2", jobTitle: "Product Designer", company: "Global Solutions", location: "Remote", status: "INTERVIEW_SET", appliedDaysAgo: 7, companyInitial: "G" },
  { id: "3", jobTitle: "Lead Product Designer", company: "StartUp Labs", location: "New York, NY", status: "REJECTED", appliedDaysAgo: 14, companyInitial: "S" },
  { id: "4", jobTitle: "UI Engineer", company: "DataFlow Inc.", location: "Remote", status: "UNDER_REVIEW", appliedDaysAgo: 3, companyInitial: "D" },
  { id: "5", jobTitle: "Frontend Developer", company: "MediaByte", location: "Austin, TX", status: "OFFER", appliedDaysAgo: 20, companyInitial: "M" },
];

const sidebarLinks = [
  { href: "/dashboard", label: "~/dashboard", icon: "dashboard", active: true },
  { href: "/dashboard/applied", label: "./applied_jobs", icon: "work", active: false },
  { href: "/dashboard/saved", label: "./saved_jobs", icon: "bookmark", active: false },
  { href: "/dashboard/profile", label: "./profile", icon: "person", active: false },
  { href: "/dashboard/settings", label: "./settings", icon: "settings", active: false },
];

const statusConfig: Record<Application["status"], { label: string; color: string }> = {
  UNDER_REVIEW: { label: "STATUS: UNDER_REVIEW", color: "var(--color-secondary-container)" },
  INTERVIEW_SET: { label: "STATUS: INTERVIEW_SET", color: "var(--color-primary)" },
  REJECTED: { label: "STATUS: REJECTED", color: "var(--color-error)" },
  OFFER: { label: "STATUS: OFFER_RECEIVED", color: "var(--color-tertiary-fixed)" },
};

export default function DashboardPage() {
  return (
    <div style={{ backgroundColor: "var(--color-background)", minHeight: "100vh" }}>
      <div
        className="mx-auto w-full px-6 py-8 grid grid-cols-1 md:grid-cols-12 gap-6"
        style={{ maxWidth: "1280px" }}
      >
        {/* Sidebar — 3 cols */}
        <aside className="md:col-span-3">
          <nav
            className="p-4 flex flex-col gap-1 sticky"
            style={{
              top: "80px",
              backgroundColor: "var(--color-surface-container-lowest)",
              border: "1px solid var(--color-surface-variant)",
              borderRadius: "var(--radius-lg)",
            }}
          >
            {sidebarLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 px-4 py-3 text-sm font-headline transition-all"
                style={{
                  borderRadius: "var(--radius-md)",
                  backgroundColor: link.active ? "rgba(118,221,117,0.08)" : "transparent",
                  color: link.active ? "var(--color-primary-fixed-dim)" : "var(--color-on-surface)",
                  border: link.active ? "1px solid rgba(118,221,117,0.3)" : "1px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!link.active) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-surface-container)";
                    (e.currentTarget as HTMLElement).style.color = "var(--color-primary-fixed-dim)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!link.active) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                    (e.currentTarget as HTMLElement).style.color = "var(--color-on-surface)";
                  }
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main — 9 cols */}
        <main className="md:col-span-9 flex flex-col gap-6">
          {/* Welcome + Profile strength */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Welcome banner */}
            <div
              className="p-8 card-hover"
              style={{
                backgroundColor: "var(--color-surface-container-lowest)",
                border: "1px solid var(--color-surface-variant)",
                borderRadius: "var(--radius-lg)",
              }}
            >
              <h1
                className="font-headline font-bold text-2xl cursor-blink mb-2"
                style={{ color: "var(--color-primary-fixed-dim)" }}
              >
                &gt; Welcome back, Alex
              </h1>
              <p className="text-sm font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
                System status: Online. Retrieving recent activity logs...
              </p>
            </div>

            {/* Profile strength */}
            <div
              className="p-8 card-hover"
              style={{
                backgroundColor: "var(--color-surface-container-lowest)",
                border: "1px solid var(--color-surface-variant)",
                borderRadius: "var(--radius-lg)",
              }}
            >
              <div className="flex justify-between items-end mb-2">
                <h2 className="text-sm font-headline font-bold" style={{ color: "var(--color-on-surface)" }}>
                  &gt; Profile_Strength.sh
                </h2>
                <span className="text-sm font-headline font-bold" style={{ color: "var(--color-primary-fixed-dim)" }}>
                  [85%]
                </span>
              </div>
              {/* Progress bar */}
              <div
                className="w-full h-4 mb-4 flex overflow-hidden"
                style={{
                  backgroundColor: "var(--color-surface-container-highest)",
                  border: "1px solid var(--color-surface-variant)",
                }}
              >
                <div
                  className="h-full flex items-center overflow-hidden whitespace-nowrap px-1"
                  style={{
                    width: "85%",
                    backgroundColor: "var(--color-primary-fixed-dim)",
                    color: "var(--color-background)",
                    fontSize: "10px",
                    fontFamily: "var(--font-headline)",
                    fontWeight: "bold",
                  }}
                >
                  ====================================&gt;
                </div>
              </div>
              <p
                className="text-xs font-headline flex items-center gap-2"
                style={{ color: "var(--color-on-surface-variant)" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "14px", color: "var(--color-primary-fixed-dim)" }}>
                  warning
                </span>
                WARNING: Add portfolio_link to reach 100%
              </p>
            </div>
          </section>

          {/* Stats grid */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: "send", value: "12", label: "APPLIED_COUNT", color: "var(--color-primary-fixed-dim)" },
              { icon: "visibility", value: "45", label: "PROFILE_VIEWS", color: "var(--color-secondary-container)" },
              { icon: "bookmark", value: "8", label: "SAVED_JOBS", color: "var(--color-tertiary-container)" },
            ].map(({ icon, value, label, color }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center py-8 card-hover"
                style={{
                  backgroundColor: "var(--color-surface-container-lowest)",
                  border: "1px solid var(--color-surface-variant)",
                  borderRadius: "var(--radius-lg)",
                }}
              >
                <span className="material-symbols-outlined mb-2" style={{ fontSize: "36px", color }}>
                  {icon}
                </span>
                <span
                  className="font-headline font-bold"
                  style={{ fontSize: "32px", color: "var(--color-on-surface)", lineHeight: "1" }}
                >
                  {value}
                </span>
                <span
                  className="text-xs font-headline font-bold uppercase tracking-widest mt-1"
                  style={{ color: "var(--color-on-surface-variant)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </section>

          {/* Applications log */}
          <section
            className="overflow-hidden"
            style={{
              backgroundColor: "var(--color-surface-container-lowest)",
              border: "1px solid var(--color-surface-variant)",
              borderRadius: "var(--radius-lg)",
            }}
          >
            {/* Log header */}
            <div
              className="px-6 py-3 flex justify-between items-center"
              style={{
                backgroundColor: "var(--color-surface-container)",
                borderBottom: "1px solid var(--color-surface-variant)",
              }}
            >
              <h2 className="text-sm font-headline font-bold" style={{ color: "var(--color-on-surface)" }}>
                &gt; tail -n 5 recent_applications.log
              </h2>
              <Link
                href="/dashboard/applied"
                className="text-xs font-headline transition-opacity hover:opacity-70"
                style={{ color: "var(--color-primary-fixed-dim)" }}
              >
                [View All]
              </Link>
            </div>

            {/* Application rows */}
            <div>
              {mockApplications.map((app) => {
                const status = statusConfig[app.status];
                return (
                  <div
                    key={app.id}
                    className="px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all cursor-pointer border-l-2"
                    style={{ borderLeftColor: "transparent" }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.backgroundColor = "var(--color-surface-container)";
                      el.style.borderLeftColor = "var(--color-primary-fixed-dim)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.backgroundColor = "transparent";
                      el.style.borderLeftColor = "transparent";
                    }}
                  >
                    <div className="flex gap-4 items-center">
                      <div
                        className="w-12 h-12 flex items-center justify-center font-headline font-bold text-sm"
                        style={{
                          border: "1px solid var(--color-surface-variant)",
                          backgroundColor: "var(--color-surface)",
                          color: "var(--color-primary-fixed-dim)",
                        }}
                      >
                        [{app.companyInitial}]
                      </div>
                      <div>
                        <h3 className="text-sm font-headline font-bold" style={{ color: "var(--color-on-surface)" }}>
                          {app.jobTitle}
                        </h3>
                        <p className="text-xs font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
                          {app.company} :: {app.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-headline font-bold"
                        style={{
                          border: `1px solid ${status.color}`,
                          color: status.color,
                        }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: "12px" }}>
                          {app.status === "INTERVIEW_SET" || app.status === "OFFER" ? "check_circle" : "schedule"}
                        </span>
                        {status.label}
                      </span>
                      <span className="text-xs font-headline" style={{ color: "var(--color-outline)" }}>
                        Applied {app.appliedDaysAgo === 1 ? "1 day" : `${app.appliedDaysAgo} days`} ago
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
