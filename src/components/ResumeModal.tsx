import {
  ArrowUpRight,
  Check,
  Edit3,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ResumeData,
  ResumeEducationItem,
  ResumeEntry,
  SocialLinkItem,
} from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onUpdateResume: (data: ResumeData) => void;
  onResetResume: () => void;
  socialLinks: SocialLinkItem[];
  email: string;
}

export function ResumeModal({
  isOpen,
  onClose,
  resumeData,
  onUpdateResume,
  onResetResume,
  email,
}: ResumeModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ResumeData>(resumeData);

  useEffect(() => {
    setDraft(resumeData);
  }, [resumeData]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    document.body.classList.add('printing-resume');
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove('printing-resume');
    }, 300);
  };

  const handleSave = () => {
    onUpdateResume({
      ...draft,
      name: draft.name.trim() || resumeData.name,
      headline: draft.headline.trim() || resumeData.headline,
      location: draft.location.trim() || resumeData.location,
      phone: draft.phone.trim() || resumeData.phone,
      linkedinUrl: draft.linkedinUrl.trim() || resumeData.linkedinUrl,
      summary: draft.summary.trim(),
      experience: draft.experience
        .map((entry) => ({
          ...entry,
          title: entry.title.trim(),
          meta: entry.meta.trim(),
          summary: entry.summary.trim(),
        }))
        .filter((entry) => entry.title.length > 0),
      education: draft.education
        .map((edu) => ({
          ...edu,
          degree: edu.degree.trim(),
          institution: edu.institution.trim(),
          period: edu.period.trim(),
          highlights: edu.highlights.trim(),
        }))
        .filter((edu) => edu.degree.length > 0 || edu.institution.length > 0),
      awards: draft.awards.map((a) => a.trim()).filter((a) => a.length > 0),
    });
    setIsEditing(false);
  };

  const handleReset = () => {
    onResetResume();
    setIsEditing(false);
  };

  const handleAddExperience = () => {
    const newEntry: ResumeEntry = {
      id: `exp-${Date.now().toString(36)}`,
      title: 'Role | Organization',
      meta: 'Year - Year',
      summary: 'Key responsibilities, leadership outcomes, and measurable impact.',
    };
    setDraft((prev) => ({
      ...prev,
      experience: [...prev.experience, newEntry],
    }));
  };

  const handleUpdateExperience = (
    index: number,
    patch: Partial<ResumeEntry>
  ) => {
    setDraft((prev) => {
      const next = [...prev.experience];
      next[index] = { ...next[index], ...patch };
      return { ...prev, experience: next };
    });
  };

  const handleRemoveExperience = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.filter((entry) => entry.id !== id),
    }));
  };

  const handleAddEducation = () => {
    const newEdu: ResumeEducationItem = {
      id: `edu-${Date.now().toString(36)}`,
      degree: 'Program or Qualification',
      institution: 'Institution Name',
      period: '2025-2027',
      highlights: '',
    };
    setDraft((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const handleUpdateEducation = (
    index: number,
    patch: Partial<ResumeEducationItem>
  ) => {
    setDraft((prev) => {
      const next = [...prev.education];
      next[index] = { ...next[index], ...patch };
      return { ...prev, education: next };
    });
  };

  const handleRemoveEducation = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const handleAddAward = () => {
    setDraft((prev) => ({
      ...prev,
      awards: [...prev.awards, 'New Award or Certification (Year)'],
    }));
  };

  const handleUpdateAward = (index: number, value: string) => {
    setDraft((prev) => {
      const next = [...prev.awards];
      next[index] = value;
      return { ...prev, awards: next };
    });
  };

  const handleRemoveAward = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      awards: prev.awards.filter((_, i) => i !== index),
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#141414]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] border border-[#E6E6E8] rounded-[2px] shadow-xl text-[#141414]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Action Bar (excluded from print) */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E6E6E8]">
          <span className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#6B6B70]">
            Curriculum Vitae / Resume
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-[#6B6B70] hover:text-[#141414] border border-[#E6E6E8] rounded-[2px] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(resumeData);
                    setIsEditing(false);
                  }}
                  className="px-3 py-1.5 text-xs text-[#6B6B70] hover:text-[#141414] border border-[#E6E6E8] rounded-[2px] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-medium uppercase tracking-[0.12em] rounded-[2px] cursor-pointer transition-colors"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(resumeData);
                    setIsEditing(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs font-medium text-[#141414] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1E40AF] text-white rounded-[2px] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border border-[#E6E6E8] text-[#141414] hover:bg-[#F2F3F5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div
          id="resume-printable-sheet"
          className="p-6 sm:p-10 space-y-8 bg-[#FFFFFF] text-[#141414]"
        >
          {/* CV Header */}
          <div className="border-b border-[#E6E6E8] pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              {isEditing ? (
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  aria-label="Full name"
                  className="font-display-editorial text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#141414] px-2.5 py-1 border border-[#E6E6E8] rounded-[2px]"
                />
              ) : (
                <h2
                  id="resume-modal-title"
                  className="font-display-editorial text-3xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-[#141414]"
                >
                  {resumeData.name}
                </h2>
              )}

              {isEditing ? (
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) =>
                    setDraft({ ...draft, location: e.target.value })
                  }
                  aria-label="Resume location"
                  className="px-2.5 py-1 border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#141414]"
                />
              ) : (
                <span className="text-xs font-mono-tech text-[#6B6B70]">
                  {resumeData.location}
                </span>
              )}
            </div>

            {isEditing ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <input
                  type="text"
                  value={draft.phone}
                  onChange={(e) =>
                    setDraft({ ...draft, phone: e.target.value })
                  }
                  aria-label="Phone number"
                  placeholder="Phone number"
                  className="px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#141414]"
                />
                <input
                  type="url"
                  value={draft.linkedinUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, linkedinUrl: e.target.value })
                  }
                  aria-label="LinkedIn URL"
                  placeholder="LinkedIn URL"
                  className="px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#141414]"
                />
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#55555A] pt-1">
                <span className="font-mono-tech text-[#141414]">
                  {resumeData.phone}
                </span>
                <span className="text-[#C4C4C8]" aria-hidden="true">
                  |
                </span>
                <a
                  href={`mailto:${encodeURIComponent(email)}`}
                  className="font-mono-tech text-[#141414] hover:underline underline-offset-4"
                >
                  {email}
                </a>
                <span className="text-[#C4C4C8]" aria-hidden="true">
                  |
                </span>
                <a
                  href={resumeData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono-tech text-[#141414] hover:text-[#1E40AF] hover:underline underline-offset-4 break-all"
                >
                  <span>{resumeData.linkedinUrl}</span>
                  <ArrowUpRight className="w-3 h-3 no-print shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Professional Summary */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#1E40AF]">
              Professional Summary
            </h3>
            {isEditing ? (
              <textarea
                rows={4}
                value={draft.summary}
                onChange={(e) =>
                  setDraft({ ...draft, summary: e.target.value })
                }
                aria-label="Professional summary"
                className="w-full px-3 py-2 border border-[#E6E6E8] rounded-[2px] text-sm text-[#141414] leading-relaxed"
              />
            ) : (
              <p className="text-sm text-[#424245] leading-relaxed">
                {resumeData.summary}
              </p>
            )}
          </div>

          {/* Leadership & Experience */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#1E40AF]">
                Leadership &amp; Experience
              </h3>
              {isEditing && (
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E6E6E8] rounded-[2px] text-xs font-medium text-[#141414] hover:border-[#141414] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Experience</span>
                </button>
              )}
            </div>

            <div className="divide-y divide-[#E6E6E8] border-y border-[#E6E6E8]">
              {(isEditing ? draft.experience : resumeData.experience).map(
                (entry, index) => (
                  <div key={entry.id} className="py-4 space-y-1.5">
                    {isEditing ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={entry.title}
                            onChange={(e) =>
                              handleUpdateExperience(index, {
                                title: e.target.value,
                              })
                            }
                            placeholder="Role | Organization"
                            className="flex-1 px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-sm font-semibold text-[#141414]"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveExperience(entry.id)}
                            aria-label={`Remove ${entry.title}`}
                            className="p-1.5 text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          value={entry.meta}
                          onChange={(e) =>
                            handleUpdateExperience(index, {
                              meta: e.target.value,
                            })
                          }
                          placeholder="Timeframe"
                          className="w-full px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#6B6B70]"
                        />
                        <textarea
                          rows={3}
                          value={entry.summary}
                          onChange={(e) =>
                            handleUpdateExperience(index, {
                              summary: e.target.value,
                            })
                          }
                          placeholder="Summary of impact and work"
                          className="w-full px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs text-[#424245]"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h4 className="text-sm font-semibold text-[#141414]">
                            {entry.title}
                          </h4>
                          <span className="text-xs font-mono-tech text-[#6B6B70] shrink-0">
                            {entry.meta}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#55555A] leading-relaxed">
                          {entry.summary}
                        </p>
                      </>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#1E40AF]">
                Education
              </h3>
              {isEditing && (
                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E6E6E8] rounded-[2px] text-xs font-medium text-[#141414] hover:border-[#141414] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Education</span>
                </button>
              )}
            </div>

            <div className="divide-y divide-[#E6E6E8] border-y border-[#E6E6E8]">
              {(isEditing ? draft.education : resumeData.education).map(
                (edu, index) => (
                  <div key={edu.id} className="py-4 space-y-1.5">
                    {isEditing ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) =>
                              handleUpdateEducation(index, {
                                degree: e.target.value,
                              })
                            }
                            placeholder="Program / Degree"
                            className="flex-1 px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-sm font-semibold text-[#141414]"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveEducation(edu.id)}
                            aria-label={`Remove ${edu.degree}`}
                            className="p-1.5 text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) =>
                              handleUpdateEducation(index, {
                                institution: e.target.value,
                              })
                            }
                            placeholder="Institution"
                            className="px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs text-[#424245]"
                          />
                          <input
                            type="text"
                            value={edu.period}
                            onChange={(e) =>
                              handleUpdateEducation(index, {
                                period: e.target.value,
                              })
                            }
                            placeholder="Period (e.g. 2025-2027)"
                            className="px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs font-mono-tech text-[#6B6B70]"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={edu.highlights}
                          onChange={(e) =>
                            handleUpdateEducation(index, {
                              highlights: e.target.value,
                            })
                          }
                          placeholder="Activities, honors, or coursework (optional)"
                          className="w-full px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs text-[#424245]"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h4 className="text-sm font-semibold text-[#141414]">
                            {edu.degree} | {edu.institution}
                          </h4>
                          <span className="text-xs font-mono-tech text-[#6B6B70] shrink-0">
                            {edu.period}
                          </span>
                        </div>
                        {edu.highlights && (
                          <p className="text-xs sm:text-sm text-[#55555A] leading-relaxed">
                            {edu.highlights}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Awards & Certifications */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#1E40AF]">
                Awards &amp; Certifications
              </h3>
              {isEditing && (
                <button
                  type="button"
                  onClick={handleAddAward}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E6E6E8] rounded-[2px] text-xs font-medium text-[#141414] hover:border-[#141414] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Award</span>
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-2">
                {draft.awards.map((award, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={award}
                      onChange={(e) => handleUpdateAward(index, e.target.value)}
                      placeholder="Award or certification title"
                      className="flex-1 px-2.5 py-1.5 border border-[#E6E6E8] rounded-[2px] text-xs text-[#141414]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveAward(index)}
                      aria-label="Remove award"
                      className="p-1.5 text-[#6B6B70] hover:text-[#141414] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="space-y-2 text-xs sm:text-sm text-[#424245]">
                {resumeData.awards.map((award, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#1E40AF] font-mono-tech leading-relaxed"
                    >
                      —
                    </span>
                    <span className="leading-relaxed">{award}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
