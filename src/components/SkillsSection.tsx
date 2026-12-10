import { useMemo, useState } from 'react';
import { SKILLS, type SkillItem } from '../data/portfolio';

type FilterCategory = 'All' | SkillItem['category'];

const CATEGORIES: FilterCategory[] = ['All', 'Full-Stack', 'Languages', 'CS Core'];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="relative bg-[#090C13] py-24 lg:py-28 border-t border-[#E2E8F2]/8"
    >
      {/* Subtle static ambient tint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 20% 20%, rgba(94, 132, 206, 0.08) 0%, rgba(9, 12, 19, 0) 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#E2E8F2]/10 pb-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#5E84CE] uppercase">
              Technical Stack
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl text-balance">
              Tools and languages in active practice.
            </h2>
            <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#5E84CE] to-[#8B78C4]" />
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F2]/12 bg-[#0F1624] p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE] ${
                    selected
                      ? 'bg-[#5E84CE] text-[#F7FAFF] font-semibold'
                      : 'text-[#8E9BB0] hover:text-[#F3F6FA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Skills Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <article
              key={skill.name}
              className="group rounded-xl border border-[#E2E8F2]/10 bg-[#0F1624]/85 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5E84CE]/45 hover:bg-[#141D2E]"
            >
              <div className="flex items-center gap-2 text-xs text-[#8E9BB0]">
                <span className="font-medium text-[#5E84CE]">{skill.category}</span>
                <span aria-hidden="true">·</span>
                <span>{skill.stage}</span>
              </div>

              <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[#F3F6FA]">
                {skill.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#8E9BB0]">{skill.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
