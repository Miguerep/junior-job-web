"use client";

import { SavedJobsProvider } from "@/context/SavedJobsContext";
import BookmarkButton from "@/components/ui/BookmarkButton";

interface JobActionsProps {
  jobId: string;
  postedDate: string;
  views: number;
}

export default function JobActions({ jobId, postedDate, views }: JobActionsProps) {
  return (
    <SavedJobsProvider>
      <div
        className="p-6"
        style={{
          backgroundColor: "var(--color-surface-container-lowest)",
          border: "1px solid var(--color-outline-variant)",
          borderRadius: "var(--radius)",
        }}
      >
        <button
          className="w-full font-headline text-xs font-bold uppercase tracking-widest py-3 px-4 mb-2 flex justify-center items-center gap-2 transition-all active:scale-[0.98]"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-on-primary)",
            border: "1px solid var(--color-primary)",
            borderRadius: "var(--radius)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-primary-container)";
            (e.currentTarget as HTMLElement).style.color = "var(--color-on-primary-container)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "var(--color-primary)";
            (e.currentTarget as HTMLElement).style.color = "var(--color-on-primary)";
          }}
        >
          Apply Now
          <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>open_in_new</span>
        </button>

        <div className="flex items-center justify-center gap-2 w-full py-2">
          <BookmarkButton jobId={jobId} />
          <span className="text-xs font-headline font-bold uppercase tracking-widest" style={{ color: "var(--color-primary)" }}>
            Save Job
          </span>
        </div>

        <hr className="my-4" style={{ borderColor: "var(--color-outline-variant)" }} />

        <div
          className="flex items-center justify-between text-xs font-headline"
          style={{ color: "var(--color-on-surface-variant)" }}
        >
          <span>Posted: {postedDate}</span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>visibility</span>
            {views} views
          </span>
        </div>
      </div>
    </SavedJobsProvider>
  );
}
