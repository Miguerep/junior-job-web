"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface SavedJobsContextType {
  savedJobs: string[];
  toggleSave: (jobId: string) => void;
  isSaved: (jobId: string) => boolean;
}

const SavedJobsContext = createContext<SavedJobsContextType>({
  savedJobs: [],
  toggleSave: () => {},
  isSaved: () => false,
});

export function SavedJobsProvider({ children }: { children: ReactNode }) {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("tech-terminal-saved-jobs");
      if (stored) setSavedJobs(JSON.parse(stored));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleSave = (jobId: string) => {
    setSavedJobs((prev) => {
      const next = prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId];
      try {
        localStorage.setItem("tech-terminal-saved-jobs", JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const isSaved = (jobId: string) => savedJobs.includes(jobId);

  return (
    <SavedJobsContext.Provider value={{ savedJobs, toggleSave, isSaved }}>
      {children}
    </SavedJobsContext.Provider>
  );
}

export const useSavedJobs = () => useContext(SavedJobsContext);
