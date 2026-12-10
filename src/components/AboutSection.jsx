import { CURRENT_LEARNING, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#0B101B] py-24 lg:py-32 border-t border-[#E2E8F2]/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8B78C4] uppercase">
                About Me
              </p>
              <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl text-balance">
                Building strong engineering foundations from the ground up.
              </h2>
              <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#5E84CE] to-[#8B78C4]" />
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#8E9BB0]">
              <p>
                I&apos;m <span className="font-medium text-[#F3F6FA]">{PROFILE.name}</span>, a
                second-year Computer Science and Engineering student working toward becoming a
                versatile full-stack developer.
              </p>
              <p>
                My focus sits at the intersection of modern web engineering and core computer
                science: designing clean, interactive interfaces on the frontend while sharpening my
                command of algorithms, data structures, and backend architecture.
              </p>
              <p>
                Every project I build is an opportunity to bridge theory with real code—writing
                maintainable systems, learning how data moves across the stack, and iterating on
                every detail.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2E8F2]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8E9BB0]">
              <span>Second-Year CSE</span>
              <span aria-hidden="true">·</span>
              <span>Aspiring Full-Stack Developer</span>
              <span aria-hidden="true">·</span>
              <span>MERN &amp; Core CS</span>
            </div>
          </div>

          {/* Right Learning Tracks */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-baseline justify-between border-b border-[#E2E8F2]/10 pb-3">
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F3F6FA]">
                Currently Learning
              </h3>
              <span className="font-[var(--font-mono)] text-xs text-[#8E9BB0] tabular-nums">
                06 Tracks
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CURRENT_LEARNING.map((item, idx) => (
                <div
                  key={item.title}
                  className="group rounded-xl border border-[#E2E8F2]/10 bg-[#0F1624] p-5 transition-colors duration-200 hover:border-[#5E84CE]/40 hover:bg-[#141D2E]"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-xs font-medium text-[#5E84CE] tabular-nums">
                      0{idx + 1}.
                    </span>
                  </div>
                  <h4 className="font-[var(--font-display)] text-base font-semibold text-[#F3F6FA] transition-colors">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8E9BB0]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
