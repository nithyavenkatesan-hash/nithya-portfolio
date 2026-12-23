import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  CERTIFICATIONS,
  FEATURED_WORK,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildResumeText(): string {
  const projectBlocks = FEATURED_WORK.filter((w) => w.category === 'Power BI')
    .map(
      (proj) =>
        `${proj.title} (${proj.year})\n${proj.highlights
          .map((h) => `- ${h}`)
          .join('\n')}\nTools: ${proj.tools.slice(0, 2).join(', ')}.`,
    )
    .join('\n\n');

  return [
    PROFILE.fullName.toUpperCase(),
    PROFILE.degree,
    `Email: ${PROFILE.email}`,
    `Location: ${PROFILE.location}`,
    `LinkedIn: ${PROFILE.linkedinUrl}`,
    `GitHub: ${PROFILE.githubUrl}`,
    '',
    'PROFESSIONAL SUMMARY',
    PROFILE.summary,
    '',
    'TECHNICAL SKILLS',
    ...SKILL_GROUPS.map((g) => `- ${g.label}: ${g.items}`),
    '',
    'EDUCATION',
    PROFILE.education.institution,
    PROFILE.education.program,
    `CGPA: ${PROFILE.education.cgpa}`,
    `Expected Graduation: ${PROFILE.education.expectedGraduation}`,
    '',
    'CERTIFICATIONS',
    ...CERTIFICATIONS.map((c) => `- ${c}`),
    '',
    'PROJECTS',
    projectBlocks,
    '',
    'LANGUAGES',
    ...PROFILE.languages.map((l) => `- ${l}`),
  ].join('\n');
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadText = () => {
    const content = buildResumeText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Nithya_Sree_Venkatesan_Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const resumeProjects = FEATURED_WORK.filter((item) => item.category === 'Power BI');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="print-only-resume animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#18080A]/80 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden bg-[#FFFCF8] text-[#221214] border border-[#C8A695]/60 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top utility bar (hidden in print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#36171A]/12 bg-[#F3EAE1] px-5 py-3.5 sm:px-8">
          <p className="text-xs font-medium tracking-wide text-[#674741]">
            Resume Preview
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#36171A]/25 bg-transparent px-3 py-1.5 text-xs font-medium text-[#36171A] transition-colors hover:bg-[#36171A]/5 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download TXT</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#2A1114] px-3 py-1.5 text-xs font-medium text-[#F4ECE4] transition-colors hover:bg-[#411C20] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#36171A] hover:bg-[#36171A]/8 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean single-page resume document */}
        <div className="overflow-y-auto px-6 py-8 sm:px-10 sm:py-10 space-y-6">
          <div className="text-center border-b border-[#36171A]/20 pb-5">
            <h2
              id="resume-modal-title"
              className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#2A1114]"
            >
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#4B2C28]">{PROFILE.degree}</p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#674741]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-[#997060]/50 underline-offset-2 hover:text-[#2A1114]"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[#997060]/50 underline-offset-2 hover:text-[#2A1114]"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[#997060]/50 underline-offset-2 hover:text-[#2A1114]"
              >
                GitHub
              </a>
            </div>
          </div>

          <section>
            <h3 className="font-editorial text-lg font-semibold border-b border-[#36171A]/20 pb-1 text-[#2A1114]">
              Professional Summary
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#36171A]">
              {PROFILE.summary}
            </p>
          </section>

          <section>
            <h3 className="font-editorial text-lg font-semibold border-b border-[#36171A]/20 pb-1 text-[#2A1114]">
              Technical Skills
            </h3>
            <dl className="mt-2.5 space-y-1.5 text-sm text-[#36171A]">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-0.5 sm:gap-3">
                  <dt className="font-semibold text-[#2A1114]">{group.label}:</dt>
                  <dd className="text-[#4B2C28]">{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h3 className="font-editorial text-lg font-semibold border-b border-[#36171A]/20 pb-1 text-[#2A1114]">
              Education
            </h3>
            <div className="mt-2.5 text-sm space-y-0.5">
              <p className="font-semibold text-[#2A1114]">
                {PROFILE.education.institution}
              </p>
              <p className="text-[#4B2C28]">{PROFILE.education.program}</p>
              <p className="text-[#674741] tabular-nums">
                CGPA: {PROFILE.education.cgpa} · Expected Graduation:{' '}
                {PROFILE.education.expectedGraduation}
              </p>
            </div>
          </section>

          <section>
            <h3 className="font-editorial text-lg font-semibold border-b border-[#36171A]/20 pb-1 text-[#2A1114]">
              Certifications
            </h3>
            <ul className="mt-2.5 space-y-1 text-sm text-[#4B2C28] list-disc pl-5">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-editorial text-lg font-semibold border-b border-[#36171A]/20 pb-1 text-[#2A1114]">
              Projects
            </h3>
            <div className="mt-3 space-y-4">
              {resumeProjects.map((project) => (
                <div key={project.id}>
                  <p className="text-sm font-semibold text-[#2A1114]">
                    {project.title}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-sm text-[#4B2C28] list-disc pl-5">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                    <li>Tools: Power BI, Microsoft Excel.</li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-editorial text-lg font-semibold border-b border-[#36171A]/20 pb-1 text-[#2A1114]">
              Languages
            </h3>
            <p className="mt-2 text-sm text-[#4B2C28]">
              {PROFILE.languages.join(' · ')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
