"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Job, FilterState } from "@/types";
import { jobs as fallbackJobs } from "@/data/jobs";
import FilterSidebar from "@/components/jobs/FilterSidebar";
import JobCard from "@/components/jobs/JobCard";
import { SavedJobsProvider } from "@/context/SavedJobsContext";

interface JobsSearchClientProps {
  initialJobs?: Job[];
}

export default function JobsSearchClient({ initialJobs }: JobsSearchClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || "";

  const [query, setQuery] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [filters, setFilters] = useState<FilterState>({
    jobTypes: [],
    salaryRange: "Any",
    levels: [],
    workModels: [],
  });

  const jobsList = initialJobs || fallbackJobs;

  const filteredJobs = useMemo(() => {
    return jobsList.filter((job) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q)) ||
        job.level.toLowerCase().includes(q);

      const matchesType =
        filters.jobTypes.length === 0 || filters.jobTypes.includes(job.type);
      const matchesLevel =
        filters.levels.length === 0 || filters.levels.includes(job.level);
      const matchesModel =
        filters.workModels.length === 0 || filters.workModels.includes(job.workModel);

      return matchesQuery && matchesType && matchesLevel && matchesModel;
    });
  }, [jobsList, query, filters]);

  return (
    <SavedJobsProvider>
      <div style={{ backgroundColor: "var(--color-background)", minHeight: "100vh" }}>
        <div className="mx-auto px-8 py-12" style={{ maxWidth: "1280px" }}>
          {/* Search header */}
          <div className="mb-12">
            <div
              className="flex flex-col md:flex-row gap-0 mb-4"
              style={{
                backgroundColor: "var(--color-surface-container-lowest)",
                border: "1px solid var(--color-outline-variant)",
                borderRadius: "var(--radius)",
              }}
            >
              <div
                className="flex-1 flex items-center px-4"
                style={{ borderRight: "1px solid var(--color-outline-variant)" }}
              >
                <span
                  className="material-symbols-outlined mr-3"
                  style={{ color: "var(--color-on-surface-variant)", fontSize: "20px" }}
                >
                  search
                </span>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && setQuery(inputValue)}
                  placeholder="Job title, keywords, or company"
                  className="w-full bg-transparent border-none outline-none py-4 text-sm font-headline"
                  style={{ color: "var(--color-on-background)" }}
                />
              </div>
              <button
                onClick={() => setQuery(inputValue)}
                className="font-headline text-xs font-bold uppercase tracking-widest px-8 py-4 transition-all active:scale-95"
                style={{
                  backgroundColor: "var(--color-primary-container)",
                  color: "var(--color-on-primary-container)",
                  borderRadius: "0 var(--radius) var(--radius) 0",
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
                Search
              </button>
            </div>

            <h1
              className="font-headline font-bold"
              style={{
                color: "var(--color-primary)",
                fontSize: "clamp(24px, 3vw, 40px)",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
              }}
            >
              &gt;_ {query ? `${query} Jobs` : "All Tech Jobs"}
            </h1>
            <p
              className="mt-1 text-sm font-headline"
              style={{ color: "var(--color-on-surface-variant)" }}
            >
              Showing {filteredJobs.length} open position{filteredJobs.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* 4/8 grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4">
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                totalResults={filteredJobs.length}
              />
            </div>

            <section className="md:col-span-8 flex flex-col gap-4">
              {filteredJobs.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-24 text-center"
                  style={{
                    backgroundColor: "var(--color-surface-container)",
                    border: "1px solid var(--color-outline-variant)",
                    borderRadius: "var(--radius-lg)",
                  }}
                >
                  <span
                    className="material-symbols-outlined mb-4"
                    style={{ fontSize: "48px", color: "var(--color-on-surface-variant)" }}
                  >
                    search_off
                  </span>
                  <p
                    className="font-headline font-bold"
                    style={{ color: "var(--color-on-surface-variant)" }}
                  >
                    No jobs match your filters
                  </p>
                  <p
                    className="text-sm mt-1"
                    style={{ color: "var(--color-on-surface-variant)" }}
                  >
                    Try adjusting your search or reset the filters
                  </p>
                </div>
              ) : (
                filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
              )}
            </section>
          </div>
        </div>
      </div>
    </SavedJobsProvider>
  );
}
