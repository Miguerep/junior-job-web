"use client";

import Link from "next/link";
import { Job } from "@/types";
import { jobs as fallbackJobs } from "@/data/jobs";
import JobCard from "@/components/jobs/JobCard";

interface FeaturedJobsProps {
  initialJobs?: Job[];
}

export default function FeaturedJobs({ initialJobs }: FeaturedJobsProps) {
  const featured = initialJobs || fallbackJobs.slice(0, 4);

  return (
    <section
      className="py-20 px-8 border-t"
      style={{
        backgroundColor: "var(--color-surface-container-low)",
        borderColor: "rgba(63,74,60,0.3)",
      }}
    >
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
              Featured Jobs
            </h2>
            <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
              Hand-picked opportunities from leading companies.
            </p>
          </div>
          <Link
            href="/jobs"
            className="hidden md:flex items-center text-xs font-headline font-bold uppercase tracking-widest transition-opacity hover:opacity-70"
            style={{ color: "var(--color-primary)" }}
          >
            Browse all jobs
            <span className="material-symbols-outlined ml-1" style={{ fontSize: "18px" }}>arrow_forward</span>
          </Link>
        </div>

        {/* Job cards list */}
        <div className="flex flex-col gap-4">
          {featured.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {/* Load more */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/jobs"
            className="font-headline text-xs font-bold uppercase tracking-widest px-8 py-3 transition-all active:scale-95"
            style={{
              backgroundColor: "transparent",
              border: "1px solid var(--color-primary)",
              color: "var(--color-primary)",
              borderRadius: "var(--radius)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-surface-container-high)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
            }}
          >
            Browse All Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
