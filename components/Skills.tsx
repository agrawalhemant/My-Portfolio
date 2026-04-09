'use client';

import styles from './Skills.module.css';

const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    color: '#512BD4',
    skills: [
      { name: 'C#',           level: 95 },
      { name: 'JavaScript',   level: 88 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙',
    color: '#512BD4',
    skills: [
      { name: '.NET Core',         level: 95 },
      { name: 'ASP.NET Web API',   level: 93 },
      { name: 'Microservices',     level: 88 },
      { name: 'Clean Architecture',level: 85 },
      { name: 'SSIS / SSRS',       level: 82 },
    ],
  },
  {
    category: 'Frontend',
    icon: '</>',
    color: '#00D4FF',
    skills: [
      { name: 'React.js',   level: 88 },
      { name: 'Next.js',    level: 85 },
      { name: 'Angular',    level: 75 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄',
    color: '#3ECF8E',
    skills: [
      { name: 'PostgreSQL / Supabase', level: 88 },
      { name: 'MySQL / MSSQL',         level: 90 },
      { name: 'ElasticSearch',          level: 80 },
      { name: 'Azure Table Storage',    level: 78 },
      { name: 'Solr',                   level: 72 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    icon: '☁',
    color: '#60B4FF',
    skills: [
      { name: 'Azure',           level: 82 },
      { name: 'Docker',          level: 78 },
      { name: 'Jenkins',         level: 75 },
      { name: 'GitHub Actions',  level: 80 },
    ],
  },
  {
    category: 'Tools',
    icon: '⚒',
    color: '#8B949E',
    skills: [
      { name: 'Git',      level: 92 },
      { name: 'Postman',  level: 90 },
      { name: 'Jira',     level: 85 },
      { name: 'Swagger',  level: 88 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.section} aria-label="Skills">
      <div className="container">
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>
            <span className={styles.labelLine} />
            // 04. skills
          </p>
          <h2 className={styles.sectionTitle}>Technical Stack</h2>
          <p className={styles.sectionDesc}>
            A comprehensive view of my engineering toolkit — built around backend excellence.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {skillGroups.map(group => (
            <div key={group.category} className={styles.card} role="listitem" aria-label={`${group.category} skills`}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon} style={{ color: group.color }} aria-hidden="true">{group.icon}</span>
                <h3 className={styles.cardTitle}>{group.category}</h3>
                <span className={styles.cardCount} aria-label={`${group.skills.length} skills`}>{group.skills.length}</span>
              </div>
              <div className={styles.skillList} role="list">
                {group.skills.map(skill => (
                  <div key={skill.name} className={styles.skillRow} role="listitem">
                    <div className={styles.skillMeta}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillPct} style={{ color: group.color }}>{skill.level}%</span>
                    </div>
                    <div className={styles.barTrack} role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${skill.name}: ${skill.level}%`}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${group.color}, ${group.color}99)`,
                          boxShadow: `0 0 8px ${group.color}44`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certification / quick badges */}
        <div className={styles.badgeRow} aria-label="Additional expertise badges">
          {[
            { label: 'Swagger / OpenAPI' },
            { label: 'OAuth2 / JWT'      },
            { label: 'REST API Design'   },
            { label: 'Agile / Scrum'     },
            { label: 'Clean Code'        },
            { label: 'System Design'     },
            { label: 'CI/CD Pipelines'   },
            { label: 'Code Reviews'      },
          ].map(b => (
            <span key={b.label} className={styles.badge}>{b.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
