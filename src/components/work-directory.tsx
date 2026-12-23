"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS, type ProjectCategory } from "@/lib/projects";
import { ProjectShowcase } from "./project-showcase";
import { EDITORIAL_EASE } from "./reveal";

const CATEGORIES: ProjectCategory[] = ["All", "Mobile", "Web Platforms", "Infrastructure"];

export function WorkDirectory() {
  const [active, setActive] = useState<ProjectCategory>("All");

  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <div>
      {/* Minimal underline filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-border pb-4"
      >
        {CATEGORIES.map((category) => {
          const isSelected = active === category;
          const count =
            category === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              id={`work-filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActive(category)}
              className={`relative pb-2 text-sm tracking-[-0.01em] transition-colors cursor-pointer ${
                isSelected
                  ? "font-medium text-ink"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <span>{category}</span>
              <span className="label-mono ml-1.5 text-ink-muted tabular-nums">
                {String(count).padStart(2, "0")}
              </span>
              {isSelected && (
                <motion.span
                  layoutId="work-filter-underline"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute right-0 -bottom-[17px] left-0 h-px bg-ink"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Filtered results */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
        >
          {filtered.map((project, idx) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              reversed={idx % 2 === 1}
              priority={idx === 0}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
