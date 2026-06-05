import { supabase, isSupabaseConfigured } from "./supabase";
import { jobs as mockJobs } from "@/data/jobs";
import { Job, JobType, ExperienceLevel, WorkModel } from "@/types";

/**
 * Maps a database row from the custom public.ofertas table (snake_case)
 * to the frontend Job interface (camelCase), with normalization.
 */
export function mapSupabaseJob(dbJob: any): Job {
  // 1. Calculate dates
  const now = new Date();
  const postedDate = dbJob.fecha ? new Date(dbJob.fecha) : now;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const posted = new Date(postedDate.getFullYear(), postedDate.getMonth(), postedDate.getDate());
  const diffTime = today.getTime() - posted.getTime();
  const postedDaysAgo = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));

  const formattedDate = posted.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // 2. Normalize contract type (tipo_contrato) -> JobType
  let contractType: JobType = "Full-time";
  if (dbJob.tipo_contrato) {
    const t = dbJob.tipo_contrato.toLowerCase();
    if (t.includes("parcial") || t.includes("part") || t.includes("media")) {
      contractType = "Part-time";
    } else if (
      t.includes("autónomo") ||
      t.includes("freelance") ||
      t.includes("contract") ||
      t.includes("prácticas") ||
      t.includes("beca") ||
      t.includes("temporal") ||
      t.includes("proyecto")
    ) {
      contractType = "Contract";
    }
  }

  // 3. Normalize modality (modalidad) -> WorkModel
  let workModel: WorkModel = "Remote";
  if (dbJob.modalidad) {
    const m = dbJob.modalidad.toLowerCase();
    if (m.includes("híbrido") || m.includes("hybrid") || m.includes("mixto") || m.includes("semi")) {
      workModel = "Hybrid";
    } else if (
      m.includes("presencial") ||
      m.includes("on-site") ||
      m.includes("office") ||
      m.includes("oficina") ||
      m.includes("onsite")
    ) {
      workModel = "On-site";
    }
  }

  // 4. Normalize experience level
  let level: ExperienceLevel = "Mid";
  if (dbJob.es_junior === true) {
    level = "Entry";
  } else if (
    dbJob.titulo &&
    (dbJob.titulo.toLowerCase().includes("senior") ||
      dbJob.titulo.toLowerCase().includes("sr") ||
      dbJob.titulo.toLowerCase().includes("lead") ||
      dbJob.titulo.toLowerCase().includes("principal"))
  ) {
    level = "Senior";
  }

  // 5. Build full UI Job object
  return {
    id: dbJob.id.toString(),
    title: dbJob.titulo,
    company: dbJob.empresa,
    location: dbJob.ubicacion || "Remote",
    salary: dbJob.salario || "Not specified",
    type: contractType,
    level: level,
    workModel: workModel,
    postedDaysAgo: postedDaysAgo,
    tags: dbJob.stack_tecnologico || [],
    description: dbJob.descripcion || "",
    responsibilities: [], // Custom DB structure has no responsibilities field
    requirements: [], // Custom DB structure has no requirements field
    benefits: [
      { icon: "schedule", title: "Flexible Schedule", description: "Work hours tailored to your productivity." },
      { icon: "school", title: "Professional Growth", description: "Opportunities to learn and advance your career." },
    ],
    companyInfo: {
      industry: "Technology",
      size: "Not specified",
      founded: "N/A",
      description: `Learn more about ${dbJob.empresa} and their open roles.`,
    },
    similarJobs: [],
    views: 0,
    postedDate: formattedDate,
  };
}

/**
 * Fetches all active jobs (cerrado = false) from the public.ofertas table.
 * Falls back to mock data if Supabase is down or not configured.
 */
export async function getAllJobsFromServer(): Promise<Job[]> {
  if (!isSupabaseConfigured) {
    return mockJobs;
  }

  try {
    const { data, error } = await supabase
      .from("ofertas")
      .select("*")
      .eq("cerrado", false)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase error fetching ofertas, falling back to mock:", error.message);
      return mockJobs;
    }

    if (!data || data.length === 0) {
      return mockJobs;
    }

    return data.map(mapSupabaseJob);
  } catch (err) {
    console.error("Failed to fetch ofertas from Supabase, falling back to mock:", err);
    return mockJobs;
  }
}

/**
 * Fetches active featured jobs (cerrado = false) from public.ofertas up to a limit.
 * Falls back to mock data if Supabase is down or not configured.
 */
export async function getFeaturedJobsFromServer(limit: number = 4): Promise<Job[]> {
  if (!isSupabaseConfigured) {
    return mockJobs.slice(0, limit);
  }

  try {
    const { data, error } = await supabase
      .from("ofertas")
      .select("*")
      .eq("cerrado", false)
      .limit(limit)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase error fetching featured ofertas, falling back to mock:", error.message);
      return mockJobs.slice(0, limit);
    }

    if (!data || data.length === 0) {
      return mockJobs.slice(0, limit);
    }

    return data.map(mapSupabaseJob);
  } catch (err) {
    console.error("Failed to fetch featured ofertas from Supabase, falling back to mock:", err);
    return mockJobs.slice(0, limit);
  }
}

/**
 * Fetches a single job by its ID. Parses string to numeric bigint for query.
 * Falls back to mockJobs if non-numeric string (e.g. mock IDs) or if query fails.
 */
export async function getJobByIdFromServer(id: string): Promise<Job | undefined> {
  const numericId = parseInt(id, 10);
  
  // If the ID is not a number, it's a mock string ID (like 'senior-frontend-engineer-technova')
  if (isNaN(numericId)) {
    return mockJobs.find((job) => job.id === id);
  }

  if (!isSupabaseConfigured) {
    return mockJobs.find((job) => job.id === id);
  }

  try {
    const { data, error } = await supabase
      .from("ofertas")
      .select("*")
      .eq("id", numericId)
      .maybeSingle();

    if (error) {
      console.error(`Supabase error fetching oferta ${id}, falling back to mock:`, error.message);
      return mockJobs.find((job) => job.id === id);
    }

    if (!data) {
      return mockJobs.find((job) => job.id === id);
    }

    return mapSupabaseJob(data);
  } catch (err) {
    console.error(`Failed to fetch oferta ${id} from Supabase, falling back to mock:`, err);
    return mockJobs.find((job) => job.id === id);
  }
}
