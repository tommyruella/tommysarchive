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
          <Link href="/about" className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:text-white">
            About
          </Link>
          <Link href="/archive" className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:text-white">
            Archive ↗
          </Link>
        </div>
      </header>

      <section className="relative isolate min-h-[100svh] overflow-hidden">


        <div className="pointer-events-none absolute inset-x-0 top-[39%] z-[16] flex flex-col items-center leading-[0.78] sm:top-[38%]">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 70, skewY: 5 }}
            animate={hasEntered ? { opacity: 1, y: 0, skewY: 0 } : {}}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="group/name whitespace-nowrap text-[12vw] font-black uppercase tracking-[-0.11em] text-[#f1f0ea] mix-blend-difference sm:text-[10vw]"
          >
            {Array.from("TOMMASO").map((letter, i) => <motion.span key={i} className="inline-block cursor-default" whileHover={reduceMotion ? undefined : { y: -12, rotate: i % 2 ? 7 : -7, scale: 1.12 }} transition={{ type: "spring", stiffness: 360, damping: 14 }}>{letter}</motion.span>)}
          </motion.h1>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 90, x: 30 }}
            animate={hasEntered ? { opacity: 1, y: 0, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group/name whitespace-nowrap text-[11vw] font-black uppercase tracking-[-0.11em] text-[#f1f0ea] mix-blend-difference sm:text-[9vw]"
          >
            {Array.from("RUELLA").map((letter, i) => <motion.span key={i} className="inline-block cursor-default" whileHover={reduceMotion ? undefined : { y: 10, rotate: i % 2 ? -6 : 6, scale: 1.1 }} transition={{ type: "spring", stiffness: 360, damping: 14 }}>{letter}</motion.span>)}<span className="text-[#8f8b82]">.</span>
          </motion.h1>
        </div>

        <div className="absolute inset-0 z-10">
          {collageProjects.map((project, index) => {
            const image = getProjectImage(project);
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => openProject(project.id)}
                aria-label={`Apri progetto ${project.title}`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: index % 2 ? 36 : -36 }}
                animate={hasEntered ? { opacity: 1, scale: 1, rotate: 0, x: reduceMotion ? 0 : [0, index % 2 === 0 ? -5 : 5, index % 2 === 0 ? 3 : -3, 0], y: reduceMotion ? 0 : [0, index % 2 === 0 ? -7 : 6, index % 2 === 0 ? 4 : -4, 0] } : {}}
                whileHover={reduceMotion ? undefined : { scale: 1.055, rotate: 0, zIndex: 25 }}
                whileTap={{ scale: 0.98 }}
                transition={{
                  opacity: { duration: 0.75, delay: 0.18 + index * 0.075 },
                  scale: { duration: 0.9, delay: 0.16 + index * 0.075, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 0.9, delay: 0.16 + index * 0.075 },
                  x: reduceMotion ? { duration: 0.9 } : { duration: 8 + (index % 3) * 2, delay: 1.4 + index * 0.1, repeat: Infinity, ease: "easeInOut" },
                  y: reduceMotion ? { duration: 0.9, delay: 0.16 + index * 0.075 } : { duration: 7 + (index % 4) * 1.7, delay: 1.2 + index * 0.12, repeat: Infinity, ease: "easeInOut" },
                }}
                className={`collage-piece group absolute ${placements[index % placements.length]} cursor-pointer overflow-hidden text-left`}
                style={{ zIndex: 5 + (index % 4) }}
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
                </div>

              </motion.button>
            );
          })}
        </div>

      </section>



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
              <button onClick={closeProject} className="absolute right-5 top-5 z-20 text-2xl leading-none text-white/65 transition-colors hover:text-white" aria-label="Chiudi progetto">×</button>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,.65fr)]">
                <div className="min-w-0">
                  {activeProject.primaryMedia.type === "video" && activeProject.primaryMedia.youtubeId ? (
                    <div className="aspect-video w-full overflow-hidden bg-black">
                      <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${activeProject.primaryMedia.youtubeId}?rel=0`} title={activeProject.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                    </div>
                  ) : activeProject.primaryMedia.localVideo ? (
                    <video className="aspect-video w-full bg-black object-contain" src={activeProject.primaryMedia.localVideo} poster={activeProject.primaryMedia.poster} controls playsInline />
                  ) : null}
                  {!!activeProject.stills?.length && (
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {activeProject.stills.map((still) => (
                        <figure key={still.id} className="group overflow-hidden bg-white/[0.03]">
                          <img src={still.url} alt={still.caption || activeProject.title} loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col pt-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">{activeProject.category} / {activeProject.year}</p>
                  <h2 id="project-dialog-title" className="mt-5 text-4xl font-black uppercase leading-[0.88] tracking-[-0.08em] sm:text-6xl">{activeProject.title}</h2>
                  <p className="mt-6 text-sm leading-relaxed text-white/65">{activeProject.synopsis}</p>
                  <div className="mt-8 space-y-4 border-t border-white/15 pt-5">
                    <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">My role</p><p className="mt-1 text-xs uppercase">{activeProject.role}</p></div>
                    <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">Format</p><p className="mt-1 text-xs uppercase">{activeProject.typeLabel}</p></div>
                    <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">Duration</p><p className="mt-1 text-xs uppercase">{activeProject.duration || "—"}</p></div>
                  </div>
                  {activeProject.links?.[0] && <a href={activeProject.links[0].url} target="_blank" rel="noreferrer" className="mt-8 self-start border-b border-white/60 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] hover:border-white">{activeProject.links[0].label} ↗</a>}
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
