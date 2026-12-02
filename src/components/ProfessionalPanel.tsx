import {
  ArrowUpRight,
  BookOpen,
  Check,
  Edit3,
  Globe,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { PROFESSIONAL_PROJECTS } from '../data/defaults';
import { ProjectItem, ResumeData, SocialLinkItem } from '../types';
import { ResumeModal } from './ResumeModal';

interface ProfessionalPanelProps {
  socialLinks: SocialLinkItem[];
  onUpdateSocialLinks: (links: SocialLinkItem[]) => void;
  onResetSocialLinks: () => void;
  email: string;
  onUpdateEmail: (email: string) => void;
  resumeData: ResumeData;
  onUpdateResume: (data: ResumeData) => void;
  onResetResume: () => void;
  isResumeOpen: boolean;
  onOpenResume: () => void;
  onCloseResume: () => void;
}

const WORK_DISCIPLINES = [
  {
    index: '01.',
    title: 'Parametric 3D CAD',
    description:
      'Constraint-driven mechanical parts, enclosures, hinges, snap clips, and rotary knobs in FreeCAD exported in .STEP, .STL, and .FCStd formats.',
  },
  {
    index: '02.',
    title: 'Scratch ML Systems',
    description:
      'Building tsnGPT—an autoregressive GPT language model implemented from first principles in Python and pure NumPy without high-level ML frameworks.',
  },
  {
    index: '03.',
    title: 'Aerospace & Policy Research',
    description:
      'Independent review on Mars Entry, Descent & Landing deceleration systems alongside analytical writing on geopolitics, foreign policy, and education.',
  },
  {
    index: '04.',
    title: 'Youth Circle & Leadership',
    description:
      'Co-founding @_youthcircle_ to unite student changemakers across borders through international workshops, webinars, and community campaigns.',
  },
];

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    if (project.id === 'youth-circle' || project.id === 'tsngpt') {
      return (
        <div className="aspect-4/3 w-full overflow-hidden rounded-[2px] bg-[#FFFFFF] border border-[#E6E6E8] p-4 sm:p-5 flex items-center justify-center">
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      );
    }

    return (
      <div className="aspect-4/3 w-full overflow-hidden rounded-[2px] bg-[#F2F3F5] border border-[#E6E6E8]">
        <img
          src={project.imageUrl}
          alt={project.imageAlt ?? project.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.id === 'policy-writing') {
    return (
      <div className="aspect-4/3 md:h-full md:aspect-auto w-full overflow-hidden rounded-[2px] bg-[#F2F3F5] border border-[#E6E6E8] p-6 flex flex-col justify-between min-h-[210px]">
        <div className="flex items-center justify-between text-xs text-[#6B6B70]">
          <span className="font-mono-tech text-[#141414]">hamroniti.com</span>
          <BookOpen className="w-4 h-4 text-[#6B6B70]" aria-hidden="true" />
        </div>
        <svg
          viewBox="0 0 320 120"
          className="w-full h-24 text-[#141414]/18"
          aria-hidden="true"
        >
          <line
            x1="28"
            y1="26"
            x2="210"
            y2="26"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <line
            x1="28"
            y1="44"
            x2="292"
            y2="44"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1="28"
            y1="60"
            x2="274"
            y2="60"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1="28"
            y1="76"
            x2="245"
            y2="76"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1="28"
            y1="96"
            x2="132"
            y2="96"
            stroke="#1E40AF"
            strokeWidth="2"
          />
        </svg>
        <div className="text-xs text-[#55555A] leading-relaxed">
          Geopolitics · Nepal&apos;s foreign policy · Education policy paper
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-4/3 w-full overflow-hidden rounded-[2px] bg-[#F2F3F5] border border-[#E6E6E8] p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-[#6B6B70]">
        <span className="font-mono-tech text-[#141414]">@_youthcircle_</span>
        <Globe className="w-4 h-4 text-[#6B6B70]" aria-hidden="true" />
      </div>
      <svg
        viewBox="0 0 320 120"
        className="w-full h-24 text-[#141414]/15"
        aria-hidden="true"
      >
        <circle
          cx="80"
          cy="60"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle
          cx="160"
          cy="60"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle
          cx="240"
          cy="60"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <line
          x1="20"
          y1="60"
          x2="300"
          y2="60"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>
      <div className="text-xs text-[#55555A] leading-relaxed">
        Global youth workshops · Climate &amp; women&apos;s safety advocacy
      </div>
    </div>
  );
}

export function ProfessionalPanel({
  socialLinks,
  onUpdateSocialLinks,
  onResetSocialLinks,
  email,
  onUpdateEmail,
  resumeData,
  onUpdateResume,
  onResetResume,
  isResumeOpen,
  onOpenResume,
  onCloseResume,
}: ProfessionalPanelProps) {
  const [isEditingLinks, setIsEditingLinks] = useState(false);
  const [draftLinks, setDraftLinks] = useState<SocialLinkItem[]>(socialLinks);

  // Direct Email state (synced across hero + bottom contact line)
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [draftEmail, setDraftEmail] = useState(email);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleOpenLinkEditor = () => {
    setDraftLinks(socialLinks);
    setIsEditingLinks(true);
  };

  const handleSaveLinks = () => {
    onUpdateSocialLinks(
      draftLinks.map((item) => ({
        ...item,
        url: item.url.trim() || '#',
        handle: item.handle.trim() || item.label,
      }))
    );
    setIsEditingLinks(false);
  };

  const handleResetLinks = () => {
    onResetSocialLinks();
    setIsEditingLinks(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSaveEmail = () => {
    const cleaned = draftEmail.trim();
    if (cleaned) {
      onUpdateEmail(cleaned);
    }
    setIsEditingEmail(false);
  };

  const mailtoHref = `mailto:${encodeURIComponent(email)}`;

  const resolveProjectHref = (project: ProjectItem) => {
    if (project.externalUrl) {
      return { href: project.externalUrl, isExternal: true };
    }
    if (project.socialLinkId) {
      const target = socialLinks.find((l) => l.id === project.socialLinkId);
      if (target) {
        return { href: target.url, isExternal: true };
      }
    }
    return {
      href: `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(project.title)}`,
      isExternal: false,
    };
  };

  return (
    <main className="bg-[#FFFFFF] text-[#141414]">
      {/* Top Hero & About Section */}
      <section
        id="about"
        className="bg-editorial-grain border-b border-[#E6E6E8]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center text-center">
          <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#6B6B70] mb-5 text-center">
            ROHAN DHUNGEL
          </p>

          <h1 className="font-display-editorial font-bold uppercase text-5xl sm:text-7xl tracking-[0.04em] text-[#141414] leading-[1.02] text-balance">
            BETWEEN MATTER &amp;{' '}
            <span className="text-[#1E40AF] underline decoration-[#1E40AF]/45 decoration-1 underline-offset-[10px]">
              MEANING
            </span>
          </h1>

          <blockquote className="mt-5 font-serif italic font-light text-base sm:text-lg text-[#55555A] tracking-[0.01em] max-w-xl leading-relaxed">
            &ldquo;Mankind was born on Earth. It was never meant to die
            here.&rdquo;
          </blockquote>

          <div
            aria-hidden="true"
            className="w-14 h-px bg-[#141414]/25 my-6"
          />

          <p className="text-sm sm:text-base text-[#424245] max-w-2xl leading-relaxed">
            I&apos;m Rohan Dhungel, a Cambridge International student passionate
            about connecting AI and space exploration. Building LLMs, designing
            3D CAD models, and writing research papers is how I pursue my
            curiosity. Outside of tech, I believe in leaving the world better
            than we inherited it; through local community service and as
            co-founder of Youth Circle.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#1E40AF] text-[#FFFFFF] rounded-[2px] text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2"
            >
              RESUME
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#FFFFFF]/85 border border-[#141414] text-[#141414] rounded-[2px] text-xs font-medium uppercase tracking-[0.18em] hover:border-[#1E40AF] hover:bg-[#1E40AF] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2"
            >
              EMAIL ME
            </a>
          </div>
        </div>
      </section>

      {/* Work & Selected Projects Section */}
      <section id="work" className="bg-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="border-l border-[#1E40AF] pl-4 space-y-2 mb-12">
            <p className="text-xs font-mono-tech text-[#1E40AF]">Active Work</p>
            <h2 className="font-display-editorial text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#141414]">
              CURRENT PROJECTS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORK_DISCIPLINES.map((item) => (
              <div
                key={item.index}
                className="border-t border-[#E6E6E8] pt-5 space-y-2.5"
              >
                <span className="text-xs font-mono-tech text-[#1E40AF]">
                  {item.index}
                </span>
                <h3 className="text-base font-semibold text-[#141414]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#55555A] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Work Cards */}
        <div className="border-t border-[#E6E6E8] bg-[#F7F7F8]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
            <div className="space-y-2 mb-12">
              <p className="text-xs font-mono-tech text-[#1E40AF]">
                Selected Work
              </p>
              <h2 className="font-display-editorial text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#141414]">
                Projects &amp; Research
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROFESSIONAL_PROJECTS.map((project) => {
                const { href, isExternal } = resolveProjectHref(project);
                const isWideEditorialCard = project.id === 'policy-writing';

                if (isWideEditorialCard) {
                  return (
                    <article
                      key={project.id}
                      className="group md:col-span-2 bg-[#FFFFFF] border border-[#E6E6E8] rounded-[2px] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch transition-colors duration-200 hover:border-[#CFCFD4]"
                    >
                      <div className="md:col-span-5">
                        <ProjectVisual project={project} />
                      </div>

                      <div className="md:col-span-7 flex flex-col justify-between">
                        <div className="space-y-2.5">
                          <h3 className="text-xl font-semibold text-[#141414] tracking-tight">
                            {project.title}
                          </h3>

                          <p className="text-sm text-[#55555A] leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        <div className="pt-5 mt-5 border-t border-[#E6E6E8] flex items-center justify-end">
                          <a
                            href={href}
                            {...(isExternal
                              ? {
                                  target: '_blank',
                                  rel: 'noopener noreferrer',
                                }
                              : {})}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#141414] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded"
                          >
                            <span>{project.externalLabel}</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.id}
                    className="group bg-[#FFFFFF] border border-[#E6E6E8] rounded-[2px] p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#CFCFD4]"
                  >
                    <div className="space-y-5">
                      <ProjectVisual project={project} />

                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-[#141414] tracking-tight">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#55555A] leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#E6E6E8] flex items-center justify-end">
                      <a
                        href={href}
                        {...(isExternal
                          ? {
                              target: '_blank',
                              rel: 'noopener noreferrer',
                            }
                          : {})}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#141414] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded"
                      >
                        <span>{project.externalLabel}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Profile Links & Subtle Bottom Contact Section */}
      <section
        id="contact"
        className="border-t border-[#E6E6E8] bg-editorial-grain"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-mono-tech text-[#1E40AF]">
                Profiles &amp; Channels
              </p>
              <h2 className="font-display-editorial text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#141414]">
                Connect
              </h2>
            </div>

            {isEditingLinks ? (
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={handleResetLinks}
                  className="inline-flex items-center gap-1 text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingLinks(false)}
                  className="text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveLinks}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#1E40AF] hover:bg-[#1E3A8A] text-white rounded-[2px] font-medium cursor-pointer transition-colors"
                >
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>Save</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenLinkEditor}
                className="inline-flex items-center gap-1.5 text-xs text-[#6B6B70] hover:text-[#141414] transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit Links</span>
              </button>
            )}
          </div>

          {isEditingLinks ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {draftLinks.map((link, index) => (
                <div
                  key={link.id}
                  className="p-4 bg-[#FFFFFF] border border-[#E6E6E8] rounded-[2px] space-y-2.5"
                >
                  <div className="text-xs font-semibold text-[#141414]">
                    {link.label}
                  </div>
                  <label className="block text-[11px] text-[#6B6B70]">
                    Handle
                    <input
                      type="text"
                      value={link.handle}
                      onChange={(e) => {
                        const next = [...draftLinks];
                        next[index] = { ...link, handle: e.target.value };
                        setDraftLinks(next);
                      }}
                      className="mt-1 w-full px-2.5 py-1.5 bg-[#F7F7F8] border border-[#E6E6E8] rounded-[2px] text-xs text-[#141414] focus:outline-none focus:ring-1 focus:ring-[#141414]"
                    />
                  </label>
                  <label className="block text-[11px] text-[#6B6B70]">
                    URL
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => {
                        const next = [...draftLinks];
                        next[index] = { ...link, url: e.target.value };
                        setDraftLinks(next);
                      }}
                      className="mt-1 w-full px-2.5 py-1.5 bg-[#F7F7F8] border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#141414] focus:outline-none focus:ring-1 focus:ring-[#141414]"
                    />
                  </label>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 bg-[#FFFFFF] border border-[#E6E6E8] rounded-[2px] hover:border-[#1E40AF] transition-colors flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-semibold text-[#141414]">
                        {link.label}
                      </span>
                      <span className="text-xs font-mono-tech text-[#1E40AF]">
                        {link.handle}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B6B70] truncate">
                      {link.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#6B6B70] group-hover:text-[#1E40AF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          )}

          {/* Subtle Direct Contact Line */}
          <div className="pt-8 border-t border-[#141414]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#424245]">
              <Mail
                className="w-4 h-4 text-[#1E40AF] shrink-0"
                aria-hidden="true"
              />
              {isEditingEmail ? (
                <div className="inline-flex flex-wrap items-center gap-2">
                  <input
                    type="email"
                    value={draftEmail}
                    onChange={(e) => setDraftEmail(e.target.value)}
                    aria-label="Update email address"
                    placeholder="you@example.com"
                    className="px-3 py-1.5 bg-[#FFFFFF] border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#141414] focus:outline-none focus:ring-1 focus:ring-[#1E40AF]"
                  />
                  <button
                    type="button"
                    onClick={handleSaveEmail}
                    className="px-3 py-1.5 bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs rounded-[2px] cursor-pointer transition-colors"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftEmail(email);
                      setIsEditingEmail(false);
                    }}
                    className="text-xs text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <a
                    href={mailtoHref}
                    className="font-mono-tech text-sm text-[#141414] hover:underline underline-offset-4"
                  >
                    {email}
                  </a>
                  <span className="text-[#6B6B70]" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-xs text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                  >
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                  <span className="text-[#6B6B70]" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftEmail(email);
                      setIsEditingEmail(true);
                    }}
                    className="text-xs text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                  >
                    Update email
                  </button>
                </>
              )}
            </div>

            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#1E40AF] text-[#FFFFFF] rounded-[2px] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
            >
              EMAIL ME
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E6E6E8] bg-[#FFFFFF] py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.14em] text-[#6B6B70]">
          <span>ROHAN DHUNGEL</span>
          <span>GATTHAGHAR, BHAKTAPUR, NEPAL</span>
        </div>
      </footer>

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={onCloseResume}
        resumeData={resumeData}
        onUpdateResume={onUpdateResume}
        onResetResume={onResetResume}
        socialLinks={socialLinks}
        email={email}
      />
    </main>
  );
}
