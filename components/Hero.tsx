'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

const FULL_TEXT = 'Architecting from the server up.';
const SUBTITLE_TEXTS = [
  '.NET Core & ASP.NET Web API',
  'Microservices Architecture',
  'React.js & Next.js',
  'Clean Architecture & DDD',
];

/* ─── Canvas Node Animation ─────────────────────────────────────────── */
interface Node {
  x: number; y: number;
  vx: number; vy: number;
  radius: number;
  type: 'server' | 'api' | 'db' | 'client';
  pulsePhase: number;
}
interface Packet {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
}

function initCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const W = canvas.width;
  const H = canvas.height;
  const nodeTypes: Node['type'][] = ['server', 'api', 'db', 'client'];
  const count = window.innerWidth < 768 ? 10 : 18;

  const nodes: Node[] = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    radius: Math.random() * 3 + 2.5,
    type: nodeTypes[i % nodeTypes.length],
    pulsePhase: Math.random() * Math.PI * 2,
  }));

  const packets: Packet[] = [];
  const COLORS = ['#512BD4', '#00FF41', '#00D4FF', '#7B5CF0'];
  let animId: number;
  let frame = 0;

  function spawnPacket() {
    const from = Math.floor(Math.random() * count);
    let to = Math.floor(Math.random() * count);
    while (to === from) to = Math.floor(Math.random() * count);
    packets.push({
      fromNode: from, toNode: to,
      progress: 0,
      speed: Math.random() * 0.006 + 0.003,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }

  function nodeColor(type: Node['type']) {
    switch (type) {
      case 'server': return '#512BD4';
      case 'api': return '#00D4FF';
      case 'db': return '#00FF41';
      case 'client': return '#7B5CF0';
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    frame++;
    if (frame % 90 === 0 && packets.length < 20) spawnPacket();

    // Move nodes
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      n.pulsePhase += 0.025;
    }

    // Draw edges within distance
    const MAX_DIST = Math.min(W, H) * 0.35;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[j].x - nodes[i].x;
        const dy = nodes[j].y - nodes[i].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.18;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(81,43,212,${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Draw packets
    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.progress += p.speed;
      if (p.progress >= 1) { packets.splice(i, 1); continue; }
      const fn = nodes[p.fromNode];
      const tn = nodes[p.toNode];
      const px = fn.x + (tn.x - fn.x) * p.progress;
      const py = fn.y + (tn.y - fn.y) * p.progress;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Draw nodes
    for (const n of nodes) {
      const pulse = Math.sin(n.pulsePhase) * 0.5 + 0.5;
      const color = nodeColor(n.type);

      // Glow ring
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius + 4 + pulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = `${color}18`;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10 + pulse * 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    animId = requestAnimationFrame(draw);
  }

  draw();
  return () => cancelAnimationFrame(animId);
}

/* ─── Component ─────────────────────────────────────────────────────── */
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [typedText, setTypedText] = useState('');
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [subtitleText, setSubtitleText] = useState('');
  const [subtitleDeleting, setSubtitleDeleting] = useState(false);
  const [headlineDone, setHeadlineDone] = useState(false);

  // Headline typing effect
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < FULL_TEXT.length) {
        setTypedText(FULL_TEXT.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setHeadlineDone(true);
      }
    }, 45);
    return () => clearInterval(timer);
  }, []);

  // Subtitle cycling typing effect
  useEffect(() => {
    if (!headlineDone) return;
    const target = SUBTITLE_TEXTS[subtitleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!subtitleDeleting && subtitleText.length < target.length) {
      timeout = setTimeout(() => setSubtitleText(target.slice(0, subtitleText.length + 1)), 55);
    } else if (!subtitleDeleting && subtitleText.length === target.length) {
      timeout = setTimeout(() => setSubtitleDeleting(true), 2200);
    } else if (subtitleDeleting && subtitleText.length > 0) {
      timeout = setTimeout(() => setSubtitleText(t => t.slice(0, -1)), 28);
    } else if (subtitleDeleting && subtitleText.length === 0) {
      setSubtitleDeleting(false);
      setSubtitleIdx(i => (i + 1) % SUBTITLE_TEXTS.length);
    }
    return () => clearTimeout(timeout);
  }, [headlineDone, subtitleText, subtitleDeleting, subtitleIdx]);

  // Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const cleanup = initCanvas(canvas);
    window.addEventListener('resize', resize);
    return () => { cleanup(); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <section id="home" className={styles.hero} aria-label="Introduction">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      {/* Scanline overlay */}
      <div className={styles.scanline} aria-hidden="true" />

      <div className={`${styles.content} container`}>
        <div className={styles.leftCol}>
          {/* Status line */}
          <div className={styles.statusLine}>
            <span className={styles.statusIndicator} aria-hidden="true" />
            <span className={styles.mono}>system.status</span>
            <span className={styles.statusValue}>&nbsp;= &quot;ONLINE&quot;</span>
          </div>

          {/* Main headline */}
          <h1 className={styles.headline}>
            <span className={styles.headlineName}>Hemant Agrawal</span>
            <span className={styles.headlineSep} aria-hidden="true">---------</span>
            <span className={styles.headlineTypedWrapper}>
              <span className={styles.ghostText} aria-hidden="true">Architecting from the server up.</span>
              <span className={styles.headlineTyped} aria-live="polite">
                {typedText}
                <span className={styles.cursor} aria-hidden="true" />
              </span>
            </span>
          </h1>

          {/* Subtitle with cycling text */}
          <div className={styles.subtitle} aria-live="polite">
            <span className={styles.subtitlePrompt} aria-hidden="true">{'>'}</span>
            <span className={styles.subtitleStack}>{subtitleText}</span>
            <span className={styles.subtitleCursor} aria-hidden="true" />
          </div>

          {/* Description */}
          <p className={styles.description}>
            Senior Software Engineer building robust backend systems with{' '}
            <mark className={styles.highlight}>.NET microservices</mark>, clean architecture,
            and seamless{' '}
            <mark className={styles.highlight}>React / Next.js</mark> frontends.
            Currently at <a href='https://www.bold.com/' target='_blank' rel='noopener noreferrer' className={styles.infoValue}>Bold Technologies</a>, scaling distributed systems.
          </p>

          {/* Metric chips */}
          <div className={styles.metrics} role="list" aria-label="Experience metrics">
            {[
              { val: '5+', label: 'Years XP' },
              { val: '2', label: 'Companies' },
              { val: '3+', label: 'Projects Shipped' },
              { val: '∞', label: 'APIs Built' },
            ].map(m => (
              <div key={m.label} className={styles.metricChip} role="listitem">
                <span className={styles.metricVal}>{m.val}</span>
                <span className={styles.metricLabel}>{m.label}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className={styles.cta}>
            <a
              href="#projects"
              className={styles.ctaPrimary}
              onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              id="hero-cta-projects"
            >
              <span className={styles.ctaPrompt}>{'>'}</span>
              ./view_projects.sh
              <span className={styles.ctaArrow}>▶</span>
            </a>
            <a
              href="#contact"
              className={styles.ctaSecondary}
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              id="hero-cta-contact"
            >
              <span className={styles.ctaPrompt}>$</span>
              ping_me --now
            </a>
          </div>

          {/* Social links */}
          <div className={styles.socials}>
            <a href="https://github.com/agrawalhemant" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub Profile" id="hero-github">
              <GitHubIcon />
              <span>agrawalhemant</span>
            </a>
            <span className={styles.socialDivider} aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/hemant-agrawal-work" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn Profile" id="hero-linkedin">
              <LinkedInIcon />
              <span>hemant-agrawal-work</span>
            </a>
          </div>
        </div>

        {/* Right: Server Illustration */}
        <div className={styles.rightCol} aria-hidden="true">
          <ServerRackSVG />
        </div>
      </div>

      {/* Scroll indicator */}
      <a 
        href="#projects" 
        className={styles.scrollHint} 
        aria-label="Scroll to Projects"
        onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
      >
        <span className={styles.scrollMono}>scroll_down()</span>
        <div className={styles.scrollArrow} />
      </a>
    </section>
  );
}

/* ─── Inline SVGs ───────────────────────────────────────────────────── */
function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function ServerRackSVG() {
  return (
    <svg
      viewBox="0 0 320 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.serverSvg}
      role="img"
      aria-label="Server rack illustration"
    >
      {/* Cabinet frame */}
      <rect x="20" y="20" width="280" height="360" rx="8" fill="#161B22" stroke="#30363D" strokeWidth="1.5" />
      <rect x="30" y="30" width="260" height="340" rx="6" fill="#1C2128" />

      {/* Rack units — Server 1 */}
      <rect x="40" y="45" width="240" height="48" rx="4" fill="#0D1117" stroke="#512BD4" strokeWidth="1" />
      <rect x="52" y="56" width="8" height="8" rx="2" fill="#512BD4" />
      <rect x="52" y="71" width="8" height="4" rx="1" fill="#30363D" />
      <rect x="66" y="54" width="140" height="4" rx="1" fill="#1C2128" />
      <rect x="66" y="62" width="100" height="3" rx="1" fill="#1C2128" />
      <rect x="66" y="69" width="120" height="3" rx="1" fill="#1C2128" />
      <circle cx="225" cy="62" r="6" fill="#00FF41" opacity="0.9" />
      <circle cx="225" cy="62" r="9" fill="#00FF41" opacity="0.15" />
      <circle cx="240" cy="62" r="6" fill="#512BD4" opacity="0.9" />
      <text x="57" y="89" fontFamily="monospace" fontSize="8" fill="#512BD4">.NET API</text>
      <text x="150" y="89" fontFamily="monospace" fontSize="7" fill="#6E7681">srv-01 ● RUNNING</text>

      {/* Server 2 */}
      <rect x="40" y="103" width="240" height="48" rx="4" fill="#0D1117" stroke="#30363D" strokeWidth="1" />
      <rect x="52" y="114" width="8" height="8" rx="2" fill="#00D4FF" />
      <rect x="52" y="129" width="8" height="4" rx="1" fill="#30363D" />
      <rect x="66" y="112" width="140" height="4" rx="1" fill="#1C2128" />
      <rect x="66" y="120" width="100" height="3" rx="1" fill="#1C2128" />
      <rect x="66" y="127" width="120" height="3" rx="1" fill="#1C2128" />
      <circle cx="225" cy="120" r="6" fill="#00FF41" opacity="0.9" />
      <circle cx="225" cy="120" r="9" fill="#00FF41" opacity="0.15" />
      <circle cx="240" cy="120" r="6" fill="#30363D" />
      <text x="57" y="147" fontFamily="monospace" fontSize="8" fill="#00D4FF">Auth API</text>
      <text x="150" y="147" fontFamily="monospace" fontSize="7" fill="#6E7681">srv-02 ● RUNNING</text>

      {/* Server 3 */}
      <rect x="40" y="161" width="240" height="48" rx="4" fill="#0D1117" stroke="#30363D" strokeWidth="1" />
      <rect x="52" y="172" width="8" height="8" rx="2" fill="#3ECF8E" />
      <rect x="52" y="187" width="8" height="4" rx="1" fill="#30363D" />
      <rect x="66" y="170" width="140" height="4" rx="1" fill="#1C2128" />
      <rect x="66" y="178" width="100" height="3" rx="1" fill="#1C2128" />
      <rect x="66" y="185" width="120" height="3" rx="1" fill="#1C2128" />
      <circle cx="225" cy="178" r="6" fill="#FFBD2E" opacity="0.9" />
      <circle cx="225" cy="178" r="9" fill="#FFBD2E" opacity="0.15" />
      <circle cx="240" cy="178" r="6" fill="#30363D" />
      <text x="57" y="205" fontFamily="monospace" fontSize="8" fill="#3ECF8E">PostgreSQL</text>
      <text x="150" y="205" fontFamily="monospace" fontSize="7" fill="#6E7681">db-01 ● BACKUP</text>

      {/* Server 4 */}
      <rect x="40" y="219" width="240" height="48" rx="4" fill="#0D1117" stroke="#30363D" strokeWidth="1" />
      <rect x="52" y="230" width="8" height="8" rx="2" fill="#60B4FF" />
      <rect x="52" y="245" width="8" height="4" rx="1" fill="#30363D" />
      <rect x="66" y="228" width="140" height="4" rx="1" fill="#1C2128" />
      <rect x="66" y="236" width="100" height="3" rx="1" fill="#1C2128" />
      <rect x="66" y="243" width="120" height="3" rx="1" fill="#1C2128" />
      <circle cx="225" cy="236" r="6" fill="#00FF41" opacity="0.9" />
      <circle cx="225" cy="236" r="9" fill="#00FF41" opacity="0.15" />
      <circle cx="240" cy="236" r="6" fill="#00FF41" opacity="0.6" />
      <text x="57" y="263" fontFamily="monospace" fontSize="8" fill="#60B4FF">Azure Blob</text>
      <text x="150" y="263" fontFamily="monospace" fontSize="7" fill="#6E7681">cloud ● SYNCED</text>

      {/* Patch panel */}
      <rect x="40" y="277" width="240" height="24" rx="3" fill="#0D1117" stroke="#30363D" strokeWidth="1" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
        <rect key={i} x={52 + i * 24} y="284" width="14" height="10" rx="2" fill="#1C2128" stroke="#30363D" strokeWidth="0.5" />
      ))}
      <text x="220" y="293" fontFamily="monospace" fontSize="7" fill="#6E7681">PATCH</text>

      {/* Switch */}
      <rect x="40" y="311" width="240" height="20" rx="3" fill="#0D1117" stroke="#30363D" strokeWidth="0.5" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
        <circle key={i} cx={52 + i * 16} cy="321" r="3" fill={i % 3 === 0 ? '#00FF41' : i % 3 === 1 ? '#512BD4' : '#30363D'} opacity="0.8" />
      ))}

      {/* Power strip */}
      <rect x="40" y="341" width="240" height="16" rx="2" fill="#1C2128" stroke="#30363D" strokeWidth="0.5" />
      <text x="52" y="352" fontFamily="monospace" fontSize="7" fill="#6E7681">PWR ████████████████░░░░ 68%</text>

      {/* Top vents */}
      {[0, 1, 2, 3, 4, 5, 6].map(i => (
        <line key={i} x1={40 + i * 30} y1="15" x2={40 + i * 30} y2="25" stroke="#30363D" strokeWidth="1" />
      ))}
    </svg>
  );
}
