'use client';

import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="resume" className={styles.section} aria-label="Resume and Experience">
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>
            <span className={styles.labelLine} />
            // 03. resume
          </p>
          <h2 className={styles.sectionTitle}>Experience & Education</h2>
          <p className={styles.sectionDesc}>
            A structured record of professional roles, responsibilities, and academic background.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left: JSON tree */}
          <div className={styles.jsonPane} role="region" aria-label="Experience in JSON format">
            <div className="terminal-window">
              <div className="terminal-header">
                <span className="terminal-dot red" aria-hidden="true" />
                <span className="terminal-dot yellow" aria-hidden="true" />
                <span className="terminal-dot green" aria-hidden="true" />
                <span className="terminal-title">resume.json — ReadOnly</span>
              </div>
              <div className={styles.jsonBody}>
                <code className={styles.jsonCode}>
                  <JsonLine indent={0} text="{" />
                  <JsonLine indent={1} keyText='"developer"' colon valueText='"Hemant Agrawal"' str />
                  <JsonLine indent={1} keyText='"role"' colon valueText='"Senior Software Engineer"' str />
                  <JsonLine indent={1} keyText='"specialization"' colon valueText='"Backend-First Fullstack"' str />
                  <JsonLine indent={1} keyText='"experience"' colon text="[" />

                  {/* Bold Technologies */}
                  <JsonLine indent={2} text="{" />
                  <JsonLine indent={3} keyText='"company"' colon valueText='"Bold Technologies"' str highlight="purple" />
                  <JsonLine indent={3} keyText='"title"' colon valueText='"Senior Software Engineer"' str />
                  <JsonLine indent={3} keyText='"period"' colon valueText='"Dec 2024 – Present"' str highlight="green" />
                  <JsonLine indent={3} keyText='"architecture"' colon valueText='"Microservices"' str />
                  <JsonLine indent={3} keyText='"stack"' colon text="[" />
                  <StackArray indent={4} items={['.NET','SQL','ElasticSearch','Solr','Azure DB','Azure Blob','Jenkins','Next.js']} />
                  <JsonLine indent={3} text="]," />
                  <JsonLine indent={3} keyText='"responsibilities"' colon text="[" />
                  <JsonLine indent={4} valueText='"Full-stack development (backend emphasis)"' str comma />
                  <JsonLine indent={4} valueText='"Mentoring junior developers"' str comma />
                  <JsonLine indent={4} valueText='"Agile / Scrum ceremonies"' str />
                  <JsonLine indent={3} text="]" />
                  <JsonLine indent={2} text="}," />

                  {/* Infosys */}
                  <JsonLine indent={2} text="{" />
                  <JsonLine indent={3} keyText='"company"' colon valueText='"Infosys Ltd."' str highlight="cyan" />
                  <JsonLine indent={3} keyText='"title"' colon valueText='"Senior System Engineer"' str />
                  <JsonLine indent={3} keyText='"period"' colon valueText='"Jan 2021 – Dec 2023"' str highlight="green" />
                  <JsonLine indent={3} keyText='"duration"' colon valueText='"3 years"' str />
                  <JsonLine indent={3} keyText='"stack"' colon text="[" />
                  <StackArray indent={4} items={['.NET','MVC','SQL','SSIS','SSRS','Angular','React']} />
                  <JsonLine indent={3} text="]" />
                  <JsonLine indent={2} text="}" />

                  <JsonLine indent={1} text="]," />
                  <JsonLine indent={1} keyText='"education"' colon text="{" />
                  <JsonLine indent={2} keyText='"degree"' colon valueText='"B.Tech — Computer Science & Engineering"' str />
                  <JsonLine indent={2} keyText='"institution"' colon valueText='"Maharaja Agrasen Institute of Technology"' str highlight="purple" />
                  <JsonLine indent={2} keyText='"location"' colon valueText='"New Delhi, India"' str />
                  <JsonLine indent={2} keyText='"period"' colon valueText='"2016 – 2020"' str highlight="green" />
                  <JsonLine indent={2} keyText='"cgpa"' colon valueText='7.5' num />
                  <JsonLine indent={1} text="}" />
                  <JsonLine indent={0} text="}" />
                </code>
              </div>
            </div>
          </div>

          {/* Right: Timeline cards */}
          <div className={styles.timeline} role="region" aria-label="Experience timeline">
            <div className={styles.timelineTrack} aria-hidden="true" />

            {/* Bold Technologies */}
            <article className={styles.timelineItem}>
              <div className={styles.timelineDot} aria-hidden="true">
                <span className={styles.timelineDotInner} />
              </div>
              <div className={styles.timelineCard}>
                <div className={styles.timelineCardHeader}>
                  <div>
                    <h3 className={styles.companyName}>Bold Technologies</h3>
                    <p className={styles.roleTitle}>Senior Software Engineer</p>
                  </div>
                  <span className={styles.periodBadge}>Dec 2024 – Present</span>
                </div>
                <div className={styles.archLabel}>
                  <span className={styles.archIcon} aria-hidden="true">⬡</span>
                  Microservices Architecture
                </div>
                <ul className={styles.responsibilities} aria-label="Responsibilities">
                  <li>Building and maintaining robust backend systems using microservices</li>
                  <li>Full-stack development with strong backend emphasis</li>
                  <li>Mentoring and guiding junior developers</li>
                  <li>Participating in Agile/Scrum ceremonies</li>
                </ul>
                <div className={styles.stackChips} aria-label="Technology stack">
                  {['.NET','SQL','ElasticSearch','Solr','Azure DB','Azure Blob','Jenkins','Next.js'].map(s => (
                    <span key={s} className={styles.stackChip}>{s}</span>
                  ))}
                </div>
              </div>
            </article>

            {/* Infosys */}
            <article className={styles.timelineItem}>
              <div className={styles.timelineDot} aria-hidden="true">
                <span className={styles.timelineDotInner} style={{ background: '#00D4FF' }} />
              </div>
              <div className={styles.timelineCard}>
                <div className={styles.timelineCardHeader}>
                  <div>
                    <h3 className={styles.companyName}>Infosys Ltd.</h3>
                    <p className={styles.roleTitle}>Senior System Engineer</p>
                  </div>
                  <span className={styles.periodBadge}>Jan 2021 – Dec 2023</span>
                </div>
                <div className={styles.archLabel}>
                  <span className={styles.archIcon} aria-hidden="true">⬡</span>
                  Enterprise .NET Development · 3 Years
                </div>
                <ul className={styles.responsibilities} aria-label="Responsibilities">
                  <li>Enterprise-level .NET MVC and Web API development</li>
                  <li>Data integration with SSIS and reporting via SSRS</li>
                  <li>Frontend development using Angular and React</li>
                  <li>Cross-functional collaboration in large teams</li>
                </ul>
                <div className={styles.stackChips} aria-label="Technology stack">
                  {['.NET','MVC','SQL','SSIS','SSRS','Angular','React'].map(s => (
                    <span key={s} className={`${styles.stackChip} ${styles.stackChipCyan}`}>{s}</span>
                  ))}
                </div>
              </div>
            </article>

            {/* Education */}
            <article className={styles.timelineItem}>
              <div className={styles.timelineDot} aria-hidden="true">
                <span className={styles.timelineDotInner} style={{ background: '#00FF41' }} />
              </div>
              <div className={`${styles.timelineCard} ${styles.eduCard}`}>
                <div className={styles.timelineCardHeader}>
                  <div>
                    <h3 className={styles.companyName}>Maharaja Agrasen Institute of Technology</h3>
                    <p className={styles.roleTitle}>B.Tech — Computer Science & Engineering</p>
                  </div>
                  <span className={styles.periodBadge}>2016 – 2020</span>
                </div>
                <div className={styles.archLabel}>
                  <span className={styles.archIcon} aria-hidden="true">⬡</span>
                  New Delhi, India · CGPA: 7.5
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── JSON rendering helpers ────────────────────────────────────────── */
interface JsonLineProps {
  indent: number;
  text?: string;
  keyText?: string;
  valueText?: string;
  colon?: boolean;
  str?: boolean;
  num?: boolean;
  comma?: boolean;
  highlight?: 'purple' | 'green' | 'cyan';
}

function JsonLine({ indent, text, keyText, valueText, colon, str, num, comma, highlight }: JsonLineProps) {
  const colorMap = {
    purple: '#7B5CF0',
    green: '#00FF41',
    cyan: '#00D4FF',
  };
  const valColor = highlight ? colorMap[highlight] : str ? '#A5D6FF' : num ? '#79C0FF' : '#E6EDF3';

  return (
    <div className={styles.jsonLine}>
      <span style={{ display: 'inline-block', width: `${indent * 16}px` }} aria-hidden="true" />
      {keyText && <span className={styles.jsonKey}>{keyText}</span>}
      {colon && <span className={styles.jsonColon}>: </span>}
      {valueText && (
        <span className={styles.jsonVal} style={{ color: valColor }}>
          {str ? <>&#34;{valueText}&#34;</> : valueText}
          {comma && <span className={styles.jsonPunct}>,</span>}
        </span>
      )}
      {text && <span className={styles.jsonPunct}>{text}</span>}
    </div>
  );
}

function StackArray({ indent, items }: { indent: number; items: string[] }) {
  return (
    <>
      {items.map((item, i) => (
        <div key={item} className={styles.jsonLine}>
          <span style={{ display: 'inline-block', width: `${indent * 16}px` }} aria-hidden="true" />
          <span className={styles.jsonStr}>&quot;{item}&quot;{i < items.length - 1 ? ',' : ''}</span>
        </div>
      ))}
    </>
  );
}
