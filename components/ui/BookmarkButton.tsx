"use client";

import { useSavedJobs } from "@/context/SavedJobsContext";

interface BookmarkButtonProps {
  jobId: string;
  className?: string;
}

export default function BookmarkButton({ jobId, className = "" }: BookmarkButtonProps) {
  const { toggleSave, isSaved } = useSavedJobs();
  const saved = isSaved(jobId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSave(jobId);
      }}
      className={`transition-all active:scale-90 ${className}`}
      style={{
        color: saved ? "var(--color-primary)" : "var(--color-on-surface-variant)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.color = "var(--color-primary)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.color = saved
          ? "var(--color-primary)"
          : "var(--color-on-surface-variant)";
      }}
      aria-label={saved ? "Remove from saved jobs" : "Save job"}
    >
      <span
        className={`material-symbols-outlined ${saved ? "filled" : ""}`}
        style={{ fontSize: "22px" }}
      >
        {saved ? "bookmark" : "bookmark_border"}
      </span>
    </button>
  );
}
