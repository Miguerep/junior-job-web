"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (query) params.set("query", query);
    if (location) params.set("location", location);
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <section
      className="pt-20 pb-20 px-8 border-b"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "rgba(63,74,60,0.3)",
      }}
    >
      <div className="mx-auto flex flex-col items-center text-center" style={{ maxWidth: "1280px" }}>
        {/* Terminal window */}
        <div
          className="w-full max-w-4xl text-left relative overflow-hidden"
          style={{
            backgroundColor: "var(--color-surface-container)",
            border: "1px solid var(--color-outline-variant)",
            borderRadius: "var(--radius-lg)",
            boxShadow: "0 0 30px rgba(118,221,117,0.08)",
          }}
        >
          {/* Terminal title bar */}
          <div
            className="flex items-center px-4 gap-2"
            style={{
              backgroundColor: "var(--color-surface-container-high)",
              borderBottom: "1px solid var(--color-outline-variant)",
              height: "32px",
            }}
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--color-error)" }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--color-tertiary-container)" }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--color-primary-container)" }} />
            <span
              className="ml-4 text-xs font-headline"
              style={{ color: "var(--color-on-surface-variant)" }}
            >
              bash — tech_terminal
            </span>
          </div>

          {/* Terminal content */}
          <div className="p-6 md:p-8">
            <p className="text-sm font-headline mb-2" style={{ color: "var(--color-primary)" }}>
              $ echo &quot;Find your next great opportunity in tech.&quot;
            </p>

            <h1
              className="font-headline font-bold mb-6"
              style={{
                color: "var(--color-on-background)",
                fontSize: "clamp(28px, 4vw, 48px)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
              }}
            >
              Find your next great
              <br />
              opportunity in tech
              <span
                className="animate-pulse"
                style={{ color: "var(--color-primary)" }}
              >
                _
              </span>
            </h1>

            <p className="text-sm font-headline mb-2" style={{ color: "var(--color-primary)" }}>
              $ cat description.txt
            </p>
            <p
              className="text-base mb-6 leading-relaxed"
              style={{ color: "var(--color-on-surface-variant)", maxWidth: "600px" }}
            >
              Discover thousands of job openings from top companies, startups, and remote-first organizations worldwide.
            </p>

            <p className="text-sm font-headline mb-4" style={{ color: "var(--color-primary)" }}>
              $ ./search_jobs.sh
            </p>

            {/* Search bar */}
            <div
              className="w-full flex flex-col md:flex-row gap-0 relative transition-all"
              style={{
                backgroundColor: "var(--color-surface-container-lowest)",
                border: "1px solid var(--color-outline-variant)",
                borderRadius: "var(--radius)",
              }}
            >
              <div className="flex-1 flex items-center px-4" style={{ borderRight: "1px solid var(--color-outline-variant)" }}>
                <span className="material-symbols-outlined mr-3" style={{ color: "var(--color-on-surface-variant)", fontSize: "20px" }}>
                  search
                </span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  type="text"
                  placeholder="Job title, keywords, or company"
                  className="w-full bg-transparent border-none outline-none py-4 text-sm font-headline"
                  style={{ color: "var(--color-on-background)" }}
                />
              </div>
              <div className="flex-1 flex items-center px-4">
                <span className="material-symbols-outlined mr-3" style={{ color: "var(--color-on-surface-variant)", fontSize: "20px" }}>
                  location_on
                </span>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  type="text"
                  placeholder="City, state, or Remote"
                  className="w-full bg-transparent border-none outline-none py-4 text-sm font-headline"
                  style={{ color: "var(--color-on-background)" }}
                />
              </div>
              <button
                onClick={handleSearch}
                className="font-headline text-xs font-bold uppercase tracking-widest px-8 py-4 transition-all active:scale-95"
                style={{
                  backgroundColor: "var(--color-primary-container)",
                  color: "var(--color-on-primary-container)",
                  borderRadius: "0 var(--radius) var(--radius) 0",
                  minWidth: "120px",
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
                Execute
              </button>
            </div>

            {/* Quick suggestions */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
              <span style={{ color: "var(--color-primary)" }}>grep:</span>
              {["Software Engineer", "Product Manager", "Remote", "Data Scientist"].map((term) => (
                <button
                  key={term}
                  onClick={() => { setQuery(term); router.push(`/jobs?query=${encodeURIComponent(term)}`); }}
                  className="underline transition-colors"
                  style={{
                    color: "var(--color-on-surface-variant)",
                    textDecorationColor: "rgba(118,221,117,0.4)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-on-surface-variant)")}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
