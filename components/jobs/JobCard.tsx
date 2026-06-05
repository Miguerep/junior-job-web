"use client";

import Link from "next/link";
import { Job } from "@/types";
import Badge from "@/components/ui/Badge";
import BookmarkButton from "@/components/ui/BookmarkButton";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const companyInitial = job.company.charAt(0).toUpperCase();

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex flex-col md:flex-row items-start md:items-center gap-6 p-6 transition-all job-card-hover"
      style={{
        backgroundColor: "var(--color-surface-container)",
        border: "1px solid var(--color-outline-variant)",
        borderRadius: "var(--radius-lg)",
        display: "flex",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-primary-container)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-outline-variant)";
      }}
    >
      {/* Company logo placeholder */}
      <div
        className="w-12 h-12 flex-shrink-0 flex items-center justify-center font-headline font-bold text-lg"
        style={{
          backgroundColor: "var(--color-surface-container-high)",
          border: "1px solid var(--color-outline-variant)",
          borderRadius: "var(--radius)",
          color: "var(--color-primary)",
        }}
      >
        {companyInitial}
      </div>

      {/* Main info */}
      <div className="flex-grow min-w-0">
        <div className="flex flex-wrap gap-2 mb-2">
          <h3
            className="font-headline font-semibold text-lg group-hover:text-[var(--color-primary)] transition-colors"
            style={{ color: "var(--color-on-background)" }}
          >
            {job.title}
          </h3>
        </div>
        <div
          className="flex flex-wrap items-center gap-4 text-sm font-headline mb-3"
          style={{ color: "var(--color-on-surface-variant)" }}
        >
          <span className="font-bold" style={{ color: "var(--color-on-background)" }}>
            {job.company}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined" style={{ fontSize: "15px", color: "var(--color-primary)" }}>location_on</span>
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined" style={{ fontSize: "15px", color: "var(--color-primary)" }}>payments</span>
            {job.salary}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>{job.type}</Badge>
          <Badge>{job.workModel}</Badge>
          {job.tags.filter((t) => t !== job.type && t !== job.workModel).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div
        className="w-full md:w-auto flex md:flex-col justify-between md:justify-center items-center md:items-end gap-3 border-t md:border-t-0 pt-4 md:pt-0"
        style={{ borderColor: "rgba(63,74,60,0.3)" }}
      >
        <span className="text-xs font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
          {job.postedDaysAgo === 1 ? "1 day ago" : `${job.postedDaysAgo} days ago`}
        </span>
        <div className="flex gap-2 items-center" onClick={(e) => e.preventDefault()}>
          <BookmarkButton jobId={job.id} />
          <span
            className="font-headline text-xs font-bold uppercase tracking-widest px-4 py-2 flex items-center gap-1"
            style={{
              backgroundColor: "var(--color-primary-container)",
              color: "var(--color-on-primary-container)",
              borderRadius: "var(--radius)",
            }}
          >
            View Job
            <span className="material-symbols-outlined" style={{ fontSize: "15px" }}>open_in_new</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
