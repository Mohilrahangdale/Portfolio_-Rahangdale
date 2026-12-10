import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative bg-[#090C13] py-24 lg:py-28 border-t border-[#E2E8F2]/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#5E84CE] uppercase">
              Education
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl text-balance">
              Academic foundation &amp; ongoing study.
            </h2>
            <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#5E84CE] to-[#8B78C4]" />
            <p className="text-sm leading-relaxed text-[#8E9BB0]">
              Combining formal undergraduate Computer Science &amp; Engineering coursework with
              hands-on full-stack development.
            </p>
          </div>

          <div className="lg:col-span-8 relative pl-7 sm:pl-10">
            {/* Subtle vertical timeline rail */}
            <div
              className="pointer-events-none absolute top-4 bottom-4 left-2 sm:left-3 w-[1.5px] rounded-full bg-gradient-to-b from-[#5E84CE]/55 via-[#8B78C4]/40 to-[#5E84CE]/15"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {EDUCATION.map((item, idx) => (
                <div key={item.degree} className="relative">
                  <div
                    className="pointer-events-none absolute -left-[25px] sm:-left-[33px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#5E84CE]/70 bg-[#090C13]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5E84CE]" />
                  </div>

                  <article className="rounded-2xl border border-[#E2E8F2]/10 bg-[#0F1624]/90 p-7 sm:p-8 transition-colors duration-200 hover:border-[#5E84CE]/40 hover:bg-[#141D2E]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E9BB0]">
                      <span className="font-semibold text-[#5E84CE]">{item.period}</span>
                      <span>{item.status}</span>
                    </div>

                    <h3 className="mt-3 font-[var(--font-display)] text-xl font-bold text-[#F3F6FA] sm:text-2xl">
                      {item.degree}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#8E9BB0]">{item.summary}</p>

                    <div className="mt-6 pt-5 border-t border-[#E2E8F2]/10">
                      <p className="text-xs font-semibold tracking-wider text-[#D8E0EC] uppercase">
                        {idx === 0 ? 'Core Coursework & Subjects' : 'Focused Areas'}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#8E9BB0]">
                        {item.coursework.map((course, cIdx) => (
                          <span key={course} className="inline-flex items-center gap-3">
                            <span className="text-[#D8E0EC]">{course}</span>
                            {cIdx < item.coursework.length - 1 && (
                              <span aria-hidden="true" className="text-[#5E84CE]/55">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
