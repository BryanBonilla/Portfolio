"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock, Users, Award, ExternalLink, X } from "lucide-react";
import { DevilFruitIcon } from "./icons";
import { useLanguage } from "@/lib/LanguageContext";
import type { Project, ProjectStatusKey } from "@/lib/i18n";

// Fruit color is a purely visual choice, independent of language — keyed
// by project.id so it doesn't need to live in the translated content.
const FRUIT_COLOR: Record<string, string> = {
  "catalogo-ia": "text-seal-bright",
  petmatch: "text-gold",
  "petco-ai": "text-mist/40",
};
const DEFAULT_COLOR = "text-gold";

function StatusBadge({ statusKey }: { statusKey: ProjectStatusKey }) {
  const { t } = useLanguage();
  const config: Record<ProjectStatusKey, { label: string; className: string }> = {
    shipped: { label: t.ui.statusShipped, className: "bg-gold text-deepink border-gold" },
    "in-progress": { label: t.ui.statusInProgress, className: "border-gold/60 text-gold" },
    confidential: {
      label: t.ui.statusConfidential,
      className: "border-seal-bright/50 text-mist/70",
    },
  };
  const { label, className } = config[statusKey];
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] ${className}`}
    >
      {label}
    </span>
  );
}

function FruitCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  const { t } = useLanguage();
  const color = FRUIT_COLOR[project.id] ?? DEFAULT_COLOR;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="flex h-full w-full flex-col items-center gap-3 rounded-md border border-ink-3/70 bg-ink-2/40 p-6 text-center"
    >
      <motion.div
        layoutId={`fruit-icon-${project.id}`}
        className="flex h-20 w-20 items-center justify-center"
      >
        <DevilFruitIcon locked={project.locked} className={`h-full w-full ${color}`} />
      </motion.div>

      <div>
        <h3 className="font-display text-lg text-foam">{project.name}</h3>
        <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-wide text-gold/70">
          {project.epithet}
        </p>
      </div>

      <StatusBadge statusKey={project.statusKey} />

      <span className="mt-auto pt-2 font-mono text-[0.58rem] uppercase tracking-wide text-mist/40">
        {project.locked ? t.ui.sealedTapAnyway : t.ui.tapFruit}
      </span>
    </motion.button>
  );
}

function FruitModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const color = FRUIT_COLOR[project.id] ?? DEFAULT_COLOR;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`fruit-title-${project.id}`}
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ type: "spring", duration: 0.45, bounce: 0.2 }}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-md border border-ink-3 bg-ink-2 p-6 shadow-2xl sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t.ui.closeModal}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-sm border border-ink-3 text-mist transition-colors hover:border-gold/60 hover:text-gold"
        >
          <X className="h-4 w-4" />
        </button>

        <motion.div
          layoutId={`fruit-icon-${project.id}`}
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{
            layout: { type: "spring", duration: 0.45, bounce: 0.2 },
            rotate: { duration: 0.6, ease: "easeOut" },
          }}
          className="mx-auto flex h-24 w-24 items-center justify-center"
        >
          <DevilFruitIcon locked={project.locked} className={`h-full w-full ${color}`} />
        </motion.div>

        <div className="mt-4 text-center">
          <h3
            id={`fruit-title-${project.id}`}
            className="font-display text-2xl text-foam"
          >
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-wide text-gold/70">
            {project.epithet}
          </p>
          <div className="mt-3 flex justify-center">
            <StatusBadge statusKey={project.statusKey} />
          </div>
        </div>

        <div className="mt-6 border-t border-ink-3/60 pt-6 text-left">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold/70">
            {project.role}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-mist">
            {project.summary}
          </p>

          {project.locked && (
            <p className="mt-4 flex items-start gap-2 rounded-sm border border-dashed border-ink-3 bg-ink/40 px-4 py-3 text-xs leading-relaxed text-mist/70">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mist/50" />
              {t.ui.sealedNote}
            </p>
          )}

          {project.points.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {project.points.map((point, j) => (
                <li
                  key={j}
                  className="flex gap-3 text-sm leading-relaxed text-mist"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/70" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          {(project.crew || project.honors) && (
            <div className="mt-5 flex flex-col gap-2">
              {project.crew && (
                <div className="flex items-center gap-2 text-xs text-mist/70">
                  <Users className="h-3.5 w-3.5 text-gold/70" />
                  {project.crew}
                </div>
              )}
              {project.honors?.map((honor) => (
                <div
                  key={honor}
                  className="flex items-center gap-2 text-xs text-mist/70"
                >
                  <Award className="h-3.5 w-3.5 text-gold/70" />
                  {honor}
                </div>
              ))}
            </div>
          )}

          {project.stack.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-ink-3 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-mist/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {project.links && project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-3/60 pt-4">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-gold/90 hover:text-gold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function DevilFruitGrid() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string | null>(null);
  const lastActiveEl = useRef<HTMLElement | null>(null);
  const active = t.treasures.find((p) => p.id === activeId) ?? null;

  function openProject(id: string) {
    lastActiveEl.current = document.activeElement as HTMLElement;
    setActiveId(id);
  }

  function closeModal() {
    setActiveId(null);
    // Wait a frame so the trigger card is back in the DOM/visible before
    // we try to focus it.
    requestAnimationFrame(() => lastActiveEl.current?.focus());
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.treasures.map((project) => (
          <FruitCard
            key={project.id}
            project={project}
            onSelect={() => openProject(project.id)}
          />
        ))}
      </div>

      <AnimatePresence>
        {active && <FruitModal key={active.id} project={active} onClose={closeModal} />}
      </AnimatePresence>
    </>
  );
}
