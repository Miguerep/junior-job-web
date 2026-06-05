import { Suspense } from "react";
import { getAllJobsFromServer } from "@/lib/jobs-server";
import JobsSearchClient from "@/components/jobs/JobsSearchClient";

export const metadata = {
  title: "Tech Jobs — TECH_TERMINAL",
  description: "Browse and filter the latest tech jobs, developer roles, designer roles, and more.",
};

export default async function JobsPage() {
  const jobs = await getAllJobsFromServer();

  return (
    <Suspense
      fallback={
        <div
          className="flex items-center justify-center min-h-screen"
          style={{ color: "var(--color-primary)", backgroundColor: "var(--color-background)" }}
        >
          <span className="font-headline text-lg animate-pulse">&gt;_ Loading jobs...</span>
        </div>
      }
    >
      <JobsSearchClient initialJobs={jobs} />
    </Suspense>
  );
}
