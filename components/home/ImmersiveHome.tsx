"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WORKSTATION_PROJECTS } from "@/data/projects";

const placements = [
  "left-[-2%] top-[12%] w-[34%] h-[43%] sm:left-[-1%] sm:top-[12%] sm:w-[29%] sm:h-[55%]",
  "right-[-3%] top-[7%] w-[35%] h-[36%] sm:right-[-2%] sm:top-[8%] sm:w-[30%] sm:h-[47%]",
  "left-[36%] top-[27%] w-[29%] h-[33%] sm:left-[36%] sm:top-[23%] sm:w-[25%] sm:h-[43%]",
  "left-[4%] bottom-[3%] w-[29%] h-[30%] sm:left-[8%] sm:bottom-[-4%] sm:w-[23%] sm:h-[38%]",
  "right-[3%] bottom-[1%] w-[36%] h-[34%] sm:right-[5%] sm:bottom-[-5%] sm:w-[29%] sm:h-[43%]",
  "left-[36%] bottom-[-4%] w-[28%] h-[29%] sm:left-[39%] sm:bottom-[-8%] sm:w-[22%] sm:h-[34%]",
  "left-[25%] top-[-5%] w-[20%] h-[25%] sm:left-[28%] sm:top-[-8%] sm:w-[16%] sm:h-[31%]",
  "left-[-5%] top-[52%] w-[22%] h-[27%] sm:left-[-5%] sm:top-[51%] sm:w-[18%] sm:h-[35%]",
  "right-[-5%] top-[48%] w-[22%] h-[30%] sm:right-[-5%] sm:top-[49%] sm:w-[18%] sm:h-[36%]",
  "left-[25%] top-[58%] w-[24%] h-[25%] sm:left-[25%] sm:top-[58%] sm:w-[19%] sm:h-[31%]",
  "right-[24%] top-[58%] w-[23%] h-[25%] sm:right-[24%] sm:top-[57%] sm:w-[18%] sm:h-[32%]",
];

function getProjectImage(project: (typeof WORKSTATION_PROJECTS)[number]) {
  return project.stills?.[0]?.url || project.primaryMedia.poster || "";
}

export function ImmersiveHome() {
  const reduceMotion = useReducedMotion();
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const activeProject = useMemo(
    () => WORKSTATION_PROJECTS.find((project) => project.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("project");
    const match = requested
      ? WORKSTATION_PROJECTS.find(
          (project) => project.slug === requested || project.id === requested
        )
      : null;
    if (match) setActiveProjectId(match.id);
    if ((params.get("details") === "true" || params.get("details") === "1") && !match) {
      setActiveProjectId(WORKSTATION_PROJECTS[0]?.id ?? null);
    }
    const frame = window.requestAnimationFrame(() => setHasEntered(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const openProject = useCallback((id: string) => {
    setActiveProjectId(id);
    const project = WORKSTATION_PROJECTS.find((item) => item.id === id);
    const url = new URL(window.location.href);
    if (project) url.searchParams.set("project", project.slug);
    window.history.replaceState({}, "", url.toString());
  }, []);

  const closeProject = useCallback(() => {
    setActiveProjectId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    url.searchParams.delete("details");
    window.history.replaceState({}, "", url.toString());
  }, []);

  useEffect(() => {
    if (!activeProjectId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeProject();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProjectId, closeProject]);

  const collageProjects = WORKSTATION_PROJECTS.filter(getProjectImage);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080808] text-[#f1f0ea] selection:bg-[#f1f0ea] selection:text-[#080808]">
      <header className="absolute inset-x-0 top-0 z-40 flex h-[68px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-[13px] font-extrabold uppercase tracking-[-0.06em] sm:text-base">
          TOMMASO RUELLA<span className="text-[#aaa69d]">®</span>
        </Link>
        <div className="flex items-center gap-5 sm:gap-9">
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-white/45 sm:block">
            Independent visual practice
          </span>
          <Link href="/about" className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:text-white">
            About
          </Link>
          <Link href="/archive" className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:text-white">
            Archive ↗
          </Link>
        </div>
      </header>

      <section className="relative isolate min-h-[100svh] overflow-hidden">


        <div className="pointer-events-none absolute left-5 top-7 z-10 sm:left-8 sm:top-8">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">TR—001 / Visual archive</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">Torino, IT — 2026</p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-[35%] z-[16] flex flex-col items-center leading-[0.69] sm:top-[31%]">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 70, skewY: 5 }}
            animate={hasEntered ? { opacity: 1, y: 0, skewY: 0 } : {}}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="whitespace-nowrap text-[21vw] font-black uppercase tracking-[-0.12em] text-[#f1f0ea] mix-blend-difference sm:text-[19vw]"
          >
            TOMMASO
          </motion.h1>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 90, x: 30 }}
            animate={hasEntered ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="whitespace-nowrap text-[18vw] font-black uppercase tracking-[-0.105em] text-[#f1f0ea] mix-blend-difference sm:text-[17vw]"
          >
            RUELLA<span className="text-[#8f8b82]">.</span>
          </motion.h1>
        </div>

        <div className="pointer-events-none absolute bottom-7 left-5 z-20 max-w-[190px] sm:bottom-9 sm:left-8 sm:max-w-[230px]">
          <p className="font-mono text-[9px] uppercase leading-[1.7] tracking-[0.15em] text-white/55">
            Moving image / Photography / Design
            <br />
            A visual practice in progress
          </p>
        </div>
        <div className="pointer-events-none absolute bottom-7 right-5 z-20 text-right sm:bottom-9 sm:right-8">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">Selected fragments</p>
          <p className="mt-1 font-mono text-[9px] tabular-nums text-white/30">01 — {String(collageProjects.length).padStart(2, "0")}</p>
        </div>

        <div className="absolute inset-0 z-10">
          {collageProjects.map((project, index) => {
            const image = getProjectImage(project);
            const isFeature = index === 0;
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => openProject(project.id)}
                aria-label={`Apri progetto ${project.title}`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.82, rotate: (index % 2 ? 5 : -5) }}
                animate={hasEntered ? { opacity: 1, scale: 1, rotate: index % 3 === 0 ? -2.5 : index % 3 === 1 ? 2 : -0.8, y: reduceMotion ? 0 : [0, index % 2 === 0 ? -7 : 6, index % 2 === 0 ? 4 : -4, 0] } : {}}
                whileHover={reduceMotion ? undefined : { scale: 1.055, rotate: 0, zIndex: 25 }}
                whileTap={{ scale: 0.98 }}
                transition={{
                  opacity: { duration: 0.75, delay: 0.18 + index * 0.075 },
                  scale: { duration: 0.9, delay: 0.16 + index * 0.075, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 0.9, delay: 0.16 + index * 0.075, ease: [0.16, 1, 0.3, 1] },
                  y: reduceMotion ? { duration: 0.9, delay: 0.16 + index * 0.075 } : { duration: 7 + (index % 4) * 1.7, delay: 1.2 + index * 0.12, repeat: Infinity, ease: "easeInOut" },
                }}
                className={`collage-piece group absolute ${placements[index % placements.length]} cursor-pointer overflow-hidden text-left`}
                style={{ zIndex: isFeature ? 12 : 5 + (index % 4) }}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={image}
                    alt={`${project.title} — visual`}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover opacity-[0.88] transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.12] group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/15 transition-colors duration-700 group-hover:bg-transparent" />
                  <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white opacity-0 drop-shadow transition-opacity duration-300 group-hover:opacity-100 sm:bottom-4 sm:left-4">
                    {String(index + 1).padStart(2, "0")} / {project.title}
                  </span>
                </div>

              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={hasEntered ? { opacity: 1 } : {}}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="pointer-events-none absolute left-1/2 top-[83%] z-[22] -translate-x-1/2 -translate-y-1/2 sm:top-[87%]"
        >
          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-white/35">FILM · MOTION · IMAGE · FORM</span>
        </motion.div>
      </section>

      <footer className="relative z-20 flex flex-col gap-3 border-t border-white/15 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">A personal visual practice — 2023 / 2026</p>
        <div className="flex items-center gap-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">No sound · Just images</span>
          <Link href="/archive" className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f1f0ea] underline decoration-white/35 underline-offset-4 hover:decoration-white">
            Enter the archive ↗
          </Link>
        </div>
      </footer>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeProject();
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto border border-white/20 bg-[#111] p-5 sm:p-8"
            >
              <button onClick={closeProject} className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 hover:text-white" aria-label="Chiudi progetto">Close ×</button>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">{activeProject.id} / {activeProject.category} / {activeProject.year}</p>
              <h2 id="project-dialog-title" className="mt-5 max-w-[90%] text-5xl font-black uppercase leading-[0.88] tracking-[-0.08em] sm:text-7xl">{activeProject.title}</h2>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/65">{activeProject.synopsis}</p>
              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-5 sm:grid-cols-3">
                <div><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">My role</p><p className="mt-2 text-xs uppercase">{activeProject.role}</p></div>
                <div><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">Format</p><p className="mt-2 text-xs uppercase">{activeProject.typeLabel}</p></div>
                <div><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">Duration</p><p className="mt-2 text-xs uppercase">{activeProject.duration || "—"}</p></div>
              </div>
              {activeProject.links?.[0] && (
                <a href={activeProject.links[0].url} target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-white/60 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] hover:border-white">
                  {activeProject.links[0].label} ↗
                </a>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
