import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllJobsFromServer, getJobByIdFromServer } from "@/lib/jobs-server";
import Badge from "@/components/ui/Badge";
import JobActions from "@/components/job-detail/JobActions";

interface Params {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const jobs = await getAllJobsFromServer();
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const job = await getJobByIdFromServer(id);
  if (!job) return { title: "Job Not Found" };
  return {
    title: `${job.title} at ${job.company} — TECH_TERMINAL`,
    description: job.description,
  };
}

export default async function JobDetailPage({ params }: Params) {
  const { id } = await params;
  const job = await getJobByIdFromServer(id);
  if (!job) notFound();

  return (
    <div style={{ backgroundColor: "var(--color-background)", minHeight: "100vh" }}>
      <div className="mx-auto px-6 py-12" style={{ maxWidth: "1280px" }}>
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs font-headline mb-8" style={{ color: "var(--color-outline)" }}>
          <Link href="/jobs" className="transition-colors hover:text-[var(--color-primary)]">Jobs</Link>
          <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>chevron_right</span>
          <span>{job.type}</span>
          <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>chevron_right</span>
          <span style={{ color: "var(--color-on-surface)" }}>{job.title}</span>
        </nav>

        {/* Job title header */}
        <div className="mb-8">
          <h1
            className="font-headline font-bold mb-3"
            style={{
              color: "var(--color-primary)",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
            }}
          >
            {job.title}
          </h1>
          <div
            className="flex flex-wrap items-center gap-4 text-sm font-headline"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>business</span>
              {job.company}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>location_on</span>
              {job.location}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>schedule</span>
              Posted {job.postedDaysAgo === 1 ? "1 day" : `${job.postedDaysAgo} days`} ago
            </span>
          </div>
        </div>

        {/* 8/4 grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Job description — 8 cols */}
          <div className="lg:col-span-8 space-y-6">
            {/* Chips */}
            <div className="flex flex-wrap gap-2">
              <Badge>{job.type}</Badge>
              <Badge>{job.level} Level</Badge>
              <Badge>{job.salary} / yr</Badge>
              <Badge>{job.companyInfo.size} employees</Badge>
            </div>

            {/* Description card */}
            <div
              className="p-8"
              style={{
                backgroundColor: "var(--color-surface-container-lowest)",
                border: "1px solid var(--color-outline-variant)",
                borderRadius: "var(--radius)",
              }}
            >
              <h2
                className="font-headline font-semibold mb-4"
                style={{ color: "var(--color-primary)", fontSize: "24px" }}
              >
                About the Role
              </h2>
              <p className="leading-relaxed mb-8" style={{ color: "var(--color-on-surface-variant)" }}>
                {job.description}
              </p>

              <h3
                className="font-headline font-semibold mb-4"
                style={{ color: "var(--color-primary)", fontSize: "20px" }}
              >
                Key Responsibilities
              </h3>
              <ul className="space-y-2 mb-8" style={{ color: "var(--color-on-surface-variant)" }}>
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm font-headline">
                    <span style={{ color: "var(--color-outline)" }}>›</span>
                    {r}
                  </li>
                ))}
              </ul>

              <h3
                className="font-headline font-semibold mb-4"
                style={{ color: "var(--color-primary)", fontSize: "20px" }}
              >
                Requirements
              </h3>
              <ul className="space-y-2 mb-8" style={{ color: "var(--color-on-surface-variant)" }}>
                {job.requirements.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm font-headline">
                    <span style={{ color: "var(--color-outline)" }}>›</span>
                    {r}
                  </li>
                ))}
              </ul>

              <h3
                className="font-headline font-semibold mb-6"
                style={{ color: "var(--color-primary)", fontSize: "20px" }}
              >
                Benefits &amp; Perks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {job.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className="p-2 flex-shrink-0"
                      style={{
                        backgroundColor: "var(--color-surface-container-high)",
                        border: "1px solid var(--color-outline-variant)",
                        borderRadius: "var(--radius)",
                        color: "var(--color-primary)",
                      }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>{b.icon}</span>
                    </div>
                    <div>
                      <h4
                        className="text-xs font-headline font-bold uppercase tracking-widest"
                        style={{ color: "var(--color-primary)" }}
                      >
                        {b.title}
                      </h4>
                      <p className="text-sm mt-1 font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
                        {b.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky sidebar — 4 cols */}
          <div className="lg:col-span-4">
            <div className="sticky space-y-4" style={{ top: "100px" }}>
              {/* Interactive apply / save card (client component) */}
              <JobActions jobId={job.id} postedDate={job.postedDate} views={job.views} />

              {/* Company card */}
              <div
                className="p-6"
                style={{
                  backgroundColor: "var(--color-surface-container-lowest)",
                  border: "1px solid var(--color-outline-variant)",
                  borderRadius: "var(--radius)",
                }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-14 h-14 flex items-center justify-center font-headline font-bold text-xl"
                    style={{
                      backgroundColor: "var(--color-surface-container-high)",
                      border: "1px solid var(--color-outline-variant)",
                      borderRadius: "var(--radius)",
                      color: "var(--color-primary)",
                    }}
                  >
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h3
                      className="font-headline font-semibold text-sm"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {job.company}
                    </h3>
                    <a
                      href="#"
                      className="text-xs font-headline hover:underline"
                      style={{ color: "var(--color-secondary)" }}
                    >
                      View company profile
                    </a>
                  </div>
                </div>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>
                  {job.companyInfo.description}
                </p>
                <div className="space-y-2 text-xs font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
                  {[
                    ["Industry", job.companyInfo.industry],
                    ["Size", job.companyInfo.size],
                    ["Founded", job.companyInfo.founded],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between">
                      <span>{label}:</span>
                      <span style={{ color: "var(--color-primary)" }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar jobs */}
              <div
                className="p-6"
                style={{
                  backgroundColor: "var(--color-surface-container-lowest)",
                  border: "1px solid var(--color-outline-variant)",
                  borderRadius: "var(--radius)",
                }}
              >
                <h3
                  className="font-headline font-semibold text-sm mb-4"
                  style={{ color: "var(--color-primary)" }}
                >
                  Similar Jobs
                </h3>
                <div className="space-y-4">
                  {job.similarJobs.map((similar) => (
                    <Link
                      key={similar.id}
                      href={`/jobs/${similar.id}`}
                      className="block group"
                    >
                      <h4
                        className="text-xs font-headline font-bold uppercase tracking-widest group-hover:underline"
                        style={{ color: "var(--color-primary)" }}
                      >
                        {similar.title}
                      </h4>
                      <p className="text-xs mt-0.5 font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
                        {similar.company} • {similar.location}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
