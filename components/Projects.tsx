'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';

interface Tag {
  label: string;
  variant: string;
}

interface Project {
  id: string;
  title: string;
  filename: string;
  description: string;
  tags: Tag[];
  backendNote: string;
  liveUrl: string | null;
  githubUrl: string | null;
  statusColor: string;
  statusLabel: string;
  tabColor: string;
}

const PROJECTS: Project[] = [
  {
    id: 'exam-portal',
    title: 'Enterprise Exam Portal',
    filename: 'ExamPortal.tsx',
    description:
      'A comprehensive examination platform featuring role-based access control. Admins can create & assign exams to enrolled students and generate detailed result reports. Students have a dedicated dashboard to manage exams and track performance history.',
    tags: [
      { label: 'React', variant: 'react' },
      { label: 'Tailwind CSS', variant: 'default' },
      { label: 'Supabase', variant: 'supabase' },
      { label: 'OAuth2', variant: 'dotnet' },
      { label: 'RBAC', variant: 'dotnet' },
      { label: 'PostgreSQL', variant: 'supabase' },
    ],
    backendNote: 'Multi-tenant RBAC + Real-time DB events via Supabase',
    liveUrl: null,
    githubUrl: null,
    statusColor: '#FFBD2E',
    statusLabel: 'IN DEVELOPMENT',
    tabColor: '#00D4FF',
  },
  {
    id: 'auth-api',
    title: 'Robust Authentication API',
    filename: 'AuthService.cs',
    description:
      'A fully featured Identity and Access Management API. Includes user registration, login, email/phone verification, password management, and role-based authorization (Admin/User). Utilizes secure HTTP-only Auth cookies and ships with a fully documented Swagger UI.',
    tags: [
      { label: '.NET 8', variant: 'dotnet' },
      { label: 'ASP.NET API', variant: 'dotnet' },
      { label: 'Supabase', variant: 'supabase' },
      { label: 'JWT / Cookies', variant: 'dotnet' },
      { label: 'Swagger UI', variant: 'green' },
      { label: 'OAuth2', variant: 'dotnet' },
    ],
    backendNote: 'Clean Architecture · IAM · Secure cookie auth · OpenAPI docs',
    liveUrl: 'https://authentication-c19a.onrender.com/swagger/index.html',
    githubUrl: 'https://github.com/agrawalhemant/Authentication',
    statusColor: '#00FF41',
    statusLabel: 'LIVE',
    tabColor: '#512BD4',
  },
  {
    id: 'wealthfolio',
    title: 'WealthFolio',
    filename: 'FinanceDashboard.tsx',
    description:
      'An AI-powered personal finance dashboard. Users can track investments, set financial goals, and view returns across custom timeframes via dynamic charts. Integrates external financial APIs for real-time asset pricing and utilizes Gemini AI for personalized investment feedback.',
    tags: [
      { label: 'React', variant: 'react' },
      { label: 'Supabase', variant: 'supabase' },
      { label: 'Gemini AI', variant: 'ai' },
      { label: 'Market APIs', variant: 'green' },
      { label: 'Real-time Data', variant: 'cyan' },
      { label: 'Chart.js', variant: 'default' },
    ],
    backendNote: 'AI-driven insights · Live market data · Goal engine via Supabase Edge Functions',
    liveUrl: null,
    githubUrl: 'https://github.com/agrawalhemant/WealthFolio',
    statusColor: '#00D4FF',
    statusLabel: 'OPEN SOURCE',
    tabColor: '#3ECF8E',
  },
  {
    id: 'dummy-project',
    title: 'Dummy Project',
    filename: 'DummyService.ts',
    description: 'This is a temporary dummy project added to demonstrate the horizontal slider. It will be removed later.',
    tags: [
      { label: 'Test', variant: 'default' },
    ],
    backendNote: 'Dummy note',
    liveUrl: null,
    githubUrl: null,
    statusColor: '#8B949E',
    statusLabel: 'DUMMY',
    tabColor: '#8B949E',
  },
];

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15,3 21,3 21,9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function tagClass(variant: string): string {
  const map: Record<string, string> = {
    dotnet: 'tag-dotnet',
    react: 'tag-react',
    supabase: 'tag-supabase',
    azure: 'tag-azure',
    ai: 'tag-ai',
    green: 'tag-green',
    cyan: 'tag-react',
    default: 'tag-default',
  };
  return map[variant] ?? 'tag-default';
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card} role="listitem" aria-label={project.title}>
      {/* IDE Tab bar */}
      <div className={styles.cardHeader}>
        <div className={styles.tabDots}>
          <span className={`${styles.dot} ${styles.dotRed}`} aria-hidden="true" />
          <span className={`${styles.dot} ${styles.dotYellow}`} aria-hidden="true" />
          <span className={`${styles.dot} ${styles.dotGreen}`} aria-hidden="true" />
        </div>
        <div className={styles.tab} style={{ borderTopColor: project.tabColor }}>
          <span className={styles.tabIcon} style={{ color: project.tabColor }} aria-hidden="true">⬡</span>
          <span className={styles.tabName}>{project.filename}</span>
        </div>
        <div className={styles.statusBadge}>
          <span className={styles.statusDot} style={{ background: project.statusColor, boxShadow: `0 0 6px ${project.statusColor}` }} aria-hidden="true" />
          <span className={styles.statusText} style={{ color: project.statusColor }}>{project.statusLabel}</span>
        </div>
      </div>

      {/* Body */}
      <div className={styles.cardBody}>
        {/* Line numbers + content */}
        <div className={styles.codeArea}>
          <div className={styles.lineNumbers} aria-hidden="true">
            {['01', '02', '03', '04', '05', '06'].map(n => <span key={n}>{n}</span>)}
          </div>
          <div className={styles.codeContent}>
            <span className={styles.codeComment}>{'// ' + project.backendNote}</span>
            <span className={styles.codeKeyword}>export default function </span>
            <span className={styles.codeFn}>{project.title.replace(/\s+/g, '')}</span>
            <span className={styles.codeBrace}>{'() {'}</span>
          </div>
        </div>

        {/* Project info */}
        <div className={styles.projectInfo}>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.projectDesc}>{project.description}</p>

          {/* Tags */}
          <div className={styles.tags} aria-label="Technologies used">
            {project.tags.map(t => (
              <span key={t.label} className={`tag ${tagClass(t.variant)}`}>{t.label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className={styles.cardFooter}>
        <div className={styles.footerLine}>{project.githubUrl ? '$ git remote -v' : '$ // repo not public'}</div>
        <div className={styles.actions}>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionBtn}
              aria-label={`${project.title} GitHub repository`}
              id={`project-${project.id}-github`}
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          ) : (
            <button className={styles.actionBtnDisabled} disabled aria-label="GitHub repository not available">
              <GitHubIcon />
              <span>GitHub</span>
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
              aria-label={`${project.title} live demo`}
              id={`project-${project.id}-live`}
            >
              <ExternalLinkIcon />
              <span>Live Demo</span>
            </a>
          ) : (
            <button className={styles.actionBtnDisabled} disabled aria-label="Live demo not available">
              <ExternalLinkIcon />
              <span>Live Demo</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const hasMore = PROJECTS.length > 3;
  const sliderRef = useRef<HTMLDivElement>(null);
  const thumb1Ref = useRef<HTMLDivElement>(null);
  const thumb2Ref = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    if (!hasMore) return;
    const el = sliderRef.current;
    if (!el) return;

    let animationId: number;
    let lastTime = performance.now();

    // Initial silent jump to keep away from the native left wall
    setTimeout(() => {
      if (el && el.scrollLeft === 0) {
        el.scrollLeft = el.scrollWidth / 3;
      }
    }, 100);

    const loop = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;

      if (el) {
        const W = el.scrollWidth / 3;

        // Auto move if not being interacted with
        if (!isHoveredRef.current) {
          el.scrollLeft += (dt * 0.03);
        }

        // Native infinite loop boundary jump allowing omni-directional scrolls
        if (el.scrollLeft < 0.5 * W) {
          el.scrollLeft += W;
        } else if (el.scrollLeft >= 1.5 * W) {
          el.scrollLeft -= W;
        }

        // Sync Custom Scrollbar wrapping logic
        if (thumb1Ref.current && thumb2Ref.current && W > 0) {
          const progress = (el.scrollLeft % W) / W;
          thumb1Ref.current.style.left = `${progress * 100}%`;
          thumb2Ref.current.style.left = `${(progress * 100) - 100}%`;
        }
      }
      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationId);
  }, [hasMore]);

  return (
    <section id="projects" className={styles.section} aria-label="Projects">
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel} aria-hidden="true">
            <span className={styles.labelLine} />
            // 02. projects
          </p>
          <h2 className={styles.sectionTitle}>
            Featured Projects
          </h2>
          <p className={styles.sectionDesc}>
            Systems engineered with a backend-first mindset, each card is architectured, documented, and shipped.
          </p>
        </div>

        {/* Desktop View */}
        <div className={styles.desktopOnly}>
          {hasMore ? (
            <>
              <div
                className={styles.sliderWrapper}
                ref={sliderRef}
                onMouseEnter={() => isHoveredRef.current = true}
                onMouseLeave={() => isHoveredRef.current = false}
                onTouchStart={() => isHoveredRef.current = true}
                onTouchEnd={() => isHoveredRef.current = false}
              >
                <div className={styles.sliderTrack}>
                  {/* Render 3 identical sets to buffer loop seamlessly */}
                  <div className={styles.sliderSet} aria-hidden="true">
                    {PROJECTS.map((project) => (
                      <ProjectCard key={`dup-left-${project.id}`} project={project} />
                    ))}
                  </div>
                  <div className={styles.sliderSet}>
                    {PROJECTS.map((project) => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                  <div className={styles.sliderSet} aria-hidden="true">
                    {PROJECTS.map((project) => (
                      <ProjectCard key={`dup-right-${project.id}`} project={project} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Custom Wrapping Scrollbar */}
              <div className={styles.customScrollTrack} aria-hidden="true">
                <div
                  ref={thumb1Ref}
                  className={styles.customScrollThumb}
                  style={{ width: `${100 / PROJECTS.length}%` }}
                />
                <div
                  ref={thumb2Ref}
                  className={styles.customScrollThumb}
                  style={{ width: `${100 / PROJECTS.length}%` }}
                />
              </div>
            </>
          ) : (
            <div className={styles.grid} role="list">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>

        {/* Mobile View */}
        <div className={styles.mobileOnly}>
          <div className={styles.grid} role="list">
            {PROJECTS.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* All Projects Button */}
        {hasMore && (
          <div className={styles.allProjectsWrapper}>
            <a
              href="#projects"
              className={styles.allProjectsBtn}
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <span style={{ color: '#00FF41' }}>$</span> ./view_all.sh
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
