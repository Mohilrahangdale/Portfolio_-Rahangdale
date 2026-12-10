import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, RotateCcw, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { NavSectionId } from './Navbar';

interface ContactFooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
  onReplayIntro: () => void;
}

export function ContactFooter({ onNavigate, onReplayIntro }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    setError('');
    setSubmitted(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMsg}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section
        id="contact"
        className="relative bg-[#0B101B] py-24 lg:py-32 border-t border-[#E2E8F2]/8"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 25% 80%, rgba(94, 132, 206, 0.08) 0%, rgba(11, 16, 27, 0) 75%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#5E84CE] uppercase">
                  Contact
                </p>
                <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#F3F6FA] sm:text-4xl text-balance">
                  Let&apos;s connect and build something meaningful.
                </h2>
                <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#5E84CE] to-[#8B78C4]" />
              </div>

              <p className="text-[15px] leading-relaxed text-[#8E9BB0]">
                I&apos;m always glad to connect with fellow students, developers, and mentors—whether
                to collaborate on full-stack ideas, discuss algorithms, or share learning resources.
              </p>

              {/* Direct Email Card */}
              <div className="rounded-xl border border-[#E2E8F2]/10 bg-[#0F1624] p-5 space-y-3">
                <span className="text-xs font-medium text-[#8E9BB0]">Direct Email</span>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#F3F6FA] hover:text-[#8FB0EC] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#5E84CE]" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-glow-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5E84CE]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium whitespace-nowrap"
                >
                  <Github className="h-4 w-4 text-[#5E84CE]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4 text-[#8B78C4]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Message Composer */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#E2E8F2]/12 bg-[#0F1624] p-6 sm:p-8 space-y-5 shadow-[0_18px_42px_-20px_rgba(0,0,0,0.75)]"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#D8E0EC]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#E2E8F2]/12 bg-[#090C13] px-4 py-2.5 text-sm text-[#F3F6FA] placeholder:text-[#8E9BB0]/50 focus:border-[#5E84CE] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#D8E0EC]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E2E8F2]/12 bg-[#090C13] px-4 py-2.5 text-sm text-[#F3F6FA] placeholder:text-[#8E9BB0]/50 focus:border-[#5E84CE] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D8E0EC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Share a project idea, question, or hello..."
                    className="w-full resize-none rounded-xl border border-[#E2E8F2]/12 bg-[#090C13] px-4 py-3 text-sm text-[#F3F6FA] placeholder:text-[#8E9BB0]/50 focus:border-[#5E84CE] focus:outline-none transition-colors"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-300">
                    {error}
                  </p>
                )}

                {submitted && (
                  <p className="text-xs font-medium text-[#8FB0EC]">
                    Draft prepared in your mail client for {PROFILE.email}.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#8E9BB0]">
                    Opens directly in your default mail client.
                  </span>

                  <button
                    type="submit"
                    className="btn-glow-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer with Replay Intro Action */}
      <footer className="border-t border-[#E2E8F2]/8 bg-[#090C13] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E9BB0]">
            <span className="font-[var(--font-display)] text-sm font-semibold text-[#F3F6FA]">
              {PROFILE.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} All rights reserved</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#8E9BB0]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#F3F6FA] transition-colors cursor-pointer"
            >
              Back to Top
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="btn-glow-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5E84CE]" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
