import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = ['All', 'MERN Stack', 'DSA & Logic', 'Systems & OOP'];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative bg-[#0B101B] py-24 lg:py-32 border-t border-[#E2E8F2]/8"
    >
      {/* Subtle static radial ambient depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 80% 18%, rgba(139, 120, 196, 0.08) 0%, rgba(11, 16, 27, 0) 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#E2E8F2]/10 pb-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8B78C4] uppercase">
              Learning Builds &amp; Practice
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl text-balance">
              Selected explorations across web and core CS.
            </h2>
            <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#8B78C4] to-[#5E84CE]" />
            <p className="text-sm leading-relaxed text-[#8E9BB0]">
              Focused personal study builds designed to practice full-stack architecture, data
              structures, and clean software design.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F2]/12 bg-[#0F1624] p-1 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE] ${
                    active
                      ? 'bg-[#5E84CE] text-[#F7FAFF] font-semibold'
                      : 'text-[#8E9BB0] hover:text-[#F3F6FA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, i) => {
            const isFeatured = filter === 'All' && i === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E2E8F2]/10 bg-[#0F1624]/90 p-7 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5E84CE]/45 hover:bg-[#141D2E] ${
                  isFeatured ? 'md:col-span-2 lg:p-9' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-xs text-[#8E9BB0]">
                      <span className="font-[var(--font-mono)] font-medium text-[#5E84CE] tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.scope}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect architecture details for ${project.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F2]/12 bg-[#141D2E] text-[#F3F6FA] transition-colors duration-200 group-hover:border-[#5E84CE]/60 group-hover:bg-[#5E84CE] group-hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#F3F6FA]">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#8E9BB0]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E2E8F2]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#D8E0EC]">
                    {project.stack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {idx < project.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#8E9BB0]/50">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E84CE] hover:text-[#8FB0EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E84CE]"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Inspect Architecture</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090C13]/85 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#E2E8F2]/14 bg-[#0F1624] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#5E84CE]">{selectedProject.scope}</p>
                <h3
                  id="project-modal-title"
                  className="font-[var(--font-display)] text-2xl font-bold text-[#F3F6FA]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F2]/14 bg-[#141D2E] text-[#F3F6FA] hover:border-[#5E84CE]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#8E9BB0]">
              {selectedProject.summary}
            </p>

            <div className="mt-6 space-y-6 border-t border-[#E2E8F2]/10 pt-6">
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-[#F3F6FA] uppercase">
                  Architecture &amp; Learning Notes
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.architectureNotes.map((note) => (
                    <li key={note} className="text-sm leading-relaxed text-[#8E9BB0] flex gap-3">
                      <span aria-hidden="true" className="text-[#5E84CE]">
                        —
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-[#F3F6FA] uppercase">
                  Core Concepts Practiced
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedProject.highlights.map((hl) => (
                    <li key={hl} className="text-sm leading-relaxed text-[#8E9BB0] flex gap-3">
                      <span aria-hidden="true" className="text-[#8B78C4]">
                        —
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E8F2]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#D8E0EC]">
                  {selectedProject.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {idx < selectedProject.stack.length - 1 && (
                        <span aria-hidden="true" className="text-[#8E9BB0]/50">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="btn-glow-secondary rounded-lg px-4 py-2 text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
