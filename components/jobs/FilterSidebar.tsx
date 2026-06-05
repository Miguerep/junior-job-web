"use client";

import { FilterState } from "@/types";

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  totalResults: number;
}

const jobTypes = ["Full-time", "Contract", "Part-time"] as const;
const salaryRanges = ["Any", "$80k – $120k", "$120k – $160k", "$160k+"];
const experienceLevels = ["Entry", "Mid", "Senior"] as const;
const workModels = ["Remote", "Hybrid", "On-site"] as const;

function CheckboxItem({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div
        className="w-4 h-4 flex items-center justify-center transition-all"
        style={{
          border: `1px solid ${checked ? "var(--color-primary)" : "var(--color-outline-variant)"}`,
          backgroundColor: checked ? "var(--color-primary)" : "transparent",
          borderRadius: "2px",
        }}
        onClick={() => onChange(!checked)}
      >
        {checked && (
          <span className="material-symbols-outlined" style={{ fontSize: "12px", color: "var(--color-on-primary)" }}>
            check
          </span>
        )}
      </div>
      <span
        className="text-sm font-headline"
        style={{ color: "var(--color-on-surface)" }}
      >
        {label}
      </span>
    </label>
  );
}

export default function FilterSidebar({ filters, onChange, totalResults }: FilterSidebarProps) {
  const toggleJobType = (type: (typeof jobTypes)[number], checked: boolean) => {
    onChange({
      ...filters,
      jobTypes: checked
        ? [...filters.jobTypes, type]
        : filters.jobTypes.filter((t) => t !== type),
    });
  };

  const toggleLevel = (level: (typeof experienceLevels)[number], checked: boolean) => {
    onChange({
      ...filters,
      levels: checked
        ? [...filters.levels, level]
        : filters.levels.filter((l) => l !== level),
    });
  };

  const toggleWorkModel = (model: (typeof workModels)[number], checked: boolean) => {
    onChange({
      ...filters,
      workModels: checked
        ? [...filters.workModels, model]
        : filters.workModels.filter((m) => m !== model),
    });
  };

  const resetFilters = () => {
    onChange({ jobTypes: [], salaryRange: "Any", levels: [], workModels: [] });
  };

  return (
    <aside className="space-y-4">
      <div
        className="p-6"
        style={{
          backgroundColor: "var(--color-surface-container)",
          border: "1px solid var(--color-outline-variant)",
          borderRadius: "var(--radius-lg)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3
            className="font-headline font-bold"
            style={{ color: "var(--color-primary)", fontSize: "16px" }}
          >
            Filters
          </h3>
          <button
            onClick={resetFilters}
            className="text-xs font-headline transition-opacity hover:opacity-70"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            Reset
          </button>
        </div>

        {/* Job Type */}
        <div
          className="mb-6 pb-6"
          style={{ borderBottom: "1px solid var(--color-outline-variant)" }}
        >
          <h4
            className="text-xs font-headline font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Job Type
          </h4>
          <div className="space-y-3">
            {jobTypes.map((type) => (
              <CheckboxItem
                key={type}
                label={type}
                checked={filters.jobTypes.includes(type)}
                onChange={(checked) => toggleJobType(type, checked)}
              />
            ))}
          </div>
        </div>

        {/* Salary Range */}
        <div
          className="mb-6 pb-6"
          style={{ borderBottom: "1px solid var(--color-outline-variant)" }}
        >
          <h4
            className="text-xs font-headline font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Salary Range
          </h4>
          <div className="space-y-3">
            {salaryRanges.map((range) => (
              <label key={range} className="flex items-center gap-3 cursor-pointer">
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center"
                  style={{
                    border: `1px solid ${filters.salaryRange === range ? "var(--color-primary)" : "var(--color-outline-variant)"}`,
                  }}
                  onClick={() => onChange({ ...filters, salaryRange: range })}
                >
                  {filters.salaryRange === range && (
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: "var(--color-primary)" }}
                    />
                  )}
                </div>
                <span
                  className="text-sm font-headline"
                  style={{ color: "var(--color-on-surface)" }}
                >
                  {range}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div
          className="mb-6 pb-6"
          style={{ borderBottom: "1px solid var(--color-outline-variant)" }}
        >
          <h4
            className="text-xs font-headline font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Experience Level
          </h4>
          <div className="space-y-3">
            {experienceLevels.map((level) => (
              <CheckboxItem
                key={level}
                label={level + " Level"}
                checked={filters.levels.includes(level)}
                onChange={(checked) => toggleLevel(level, checked)}
              />
            ))}
          </div>
        </div>

        {/* Work Model */}
        <div>
          <h4
            className="text-xs font-headline font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Work Model
          </h4>
          <div className="space-y-3">
            {workModels.map((model) => (
              <CheckboxItem
                key={model}
                label={model}
                checked={filters.workModels.includes(model)}
                onChange={(checked) => toggleWorkModel(model, checked)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div
        className="p-4 text-center"
        style={{
          backgroundColor: "var(--color-surface-container)",
          border: "1px solid var(--color-outline-variant)",
          borderRadius: "var(--radius-lg)",
        }}
      >
        <span className="text-sm font-headline" style={{ color: "var(--color-on-surface-variant)" }}>
          <span style={{ color: "var(--color-primary)", fontWeight: "bold" }}>{totalResults}</span> positions found
        </span>
      </div>
    </aside>
  );
}
