'use client';

import { useState, useRef, FormEvent } from 'react';
import styles from './Contact.module.css';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [logs, setLogs] = useState<string[]>([
    '> Awaiting input...',
    '> Connect via the form below or reach out directly.',
  ]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const appendLog = (msg: string) => {
    setLogs(l => [...l, msg]);
    setTimeout(() => logsEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      appendLog('✖ ERROR: Required fields missing — name, email, message');
      return;
    }
    setStatus('sending');
    appendLog(`> POST /api/contact HTTP/1.1`);
    appendLog(`> Host: hemantagrawal.work`);
    appendLog(`> Content-Type: application/json`);
    appendLog(`> Payload: { from: "${form.email}", subject: "${form.subject || '(none)'}" }`);
    appendLog('> Sending request...');

    // Transmit via Next.js serverless route
    try {
      const resp = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const payload = await resp.json();

      if (!resp.ok) {
        throw new Error(payload.error || 'Server rejected transmission');
      }

      setStatus('success');
      appendLog(`< HTTP/1.1 200 OK`);
      appendLog('< Message delivered via Resend gateway.');
      appendLog(`< Thank you, ${form.name}! I'll get in touch with you soon.`);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      appendLog(`✖ 500 ERROR: ${err.message}`);
    }
  };

  return (
    <section id="contact" className={styles.section} aria-label="Contact">
      <div className="container">
        {/* Header */}
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>
            <span className={styles.labelLine} />
            // 05. contact
          </p>
          <h2 className={styles.sectionTitle}>Initiate Connection</h2>
          <p className={styles.sectionDesc}>
            Send a POST request below, or reach out directly via email or LinkedIn.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left: Info cards */}
          <div className={styles.infoCol}>
            {/* Direct contact */}
            <div className={`terminal-window ${styles.infoCard}`} role="complementary" aria-label="Direct contact info">
              <div className="terminal-header">
                <span className="terminal-dot red" aria-hidden="true" />
                <span className="terminal-dot yellow" aria-hidden="true" />
                <span className="terminal-dot green" aria-hidden="true" />
                <span className="terminal-title">contact_info.sh</span>
              </div>
              <div className={styles.infoBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoPrompt}>$</span>
                  <span className={styles.infoLabel}>EMAIL</span>
                  <a href="mailto:hemantagrawal.work@gmail.com" className={styles.infoValue} id="contact-email">
                    hemantagrawal.work@gmail.com
                  </a>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoPrompt}>$</span>
                  <span className={styles.infoLabel}>GITHUB</span>
                  <a href="https://github.com/agrawalhemant" target="_blank" rel="noopener noreferrer" className={styles.infoValue} id="contact-github">
                    github.com/agrawalhemant
                  </a>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoPrompt}>$</span>
                  <span className={styles.infoLabel}>LINKEDIN</span>
                  <a href="https://www.linkedin.com/in/hemant-agrawal-work" target="_blank" rel="noopener noreferrer" className={styles.infoValue} id="contact-linkedin">
                    hemant-agrawal-work
                  </a>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoPrompt}>$</span>
                  <span className={styles.infoLabel}>STATUS</span>
                  <span className={`${styles.infoValue} ${styles.infoGreen}`}>Open to opportunities</span>
                </div>
              </div>
            </div>

            {/* Response log terminal */}
            <div className={`terminal-window ${styles.logCard}`} role="log" aria-label="Connection log" aria-live="polite">
              <div className="terminal-header">
                <span className="terminal-dot red" aria-hidden="true" />
                <span className="terminal-dot yellow" aria-hidden="true" />
                <span className="terminal-dot green" aria-hidden="true" />
                <span className="terminal-title">connection.log</span>
              </div>
              <div className={styles.logBody}>
                {logs.map((l, i) => (
                  <p key={i} className={`${styles.logLine} ${l.startsWith('<') ? styles.logResponse : l.includes('ERROR') ? styles.logError : ''}`}>{l}</p>
                ))}
                {status === 'sending' && (
                  <p className={styles.logLine}>
                    <span className={styles.spinner} aria-hidden="true" /> Transmitting...
                  </p>
                )}
                <div ref={logsEndRef} />
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className={`terminal-window ${styles.formCard}`} role="region" aria-label="Contact form">
            <div className="terminal-header">
              <span className="terminal-dot red" aria-hidden="true" />
              <span className="terminal-dot yellow" aria-hidden="true" />
              <span className="terminal-dot green" aria-hidden="true" />
              <span className="terminal-title">POST /api/contact — hemant-api.dev</span>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} aria-label="Contact POST request form" noValidate suppressHydrationWarning>
              <div className={styles.formHeader}>
                <span className={styles.methodBadge}>POST</span>
                <span className={styles.endpoint}>/api/v1/contact</span>
                <span className={styles.protocol}>HTTP/1.1</span>
              </div>

              {/* Name */}
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="contact-name">
                  <span className={styles.fieldPrompt}>root@hemant:~$</span>
                  <span className={styles.fieldKey}>enter_name</span>
                  <span className={styles.fieldColon}>:</span>
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="// John Doe"
                  autoComplete="name"
                  disabled={status === 'sending' || status === 'success'}
                  required
                  suppressHydrationWarning
                />
              </div>

              {/* Email */}
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="contact-email-input">
                  <span className={styles.fieldPrompt}>root@hemant:~$</span>
                  <span className={styles.fieldKey}>enter_email</span>
                  <span className={styles.fieldColon}>:</span>
                </label>
                <input
                  type="email"
                  id="contact-email-input"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="// john@example.com"
                  autoComplete="email"
                  disabled={status === 'sending' || status === 'success'}
                  required
                  suppressHydrationWarning
                />
              </div>

              {/* Subject */}
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="contact-subject">
                  <span className={styles.fieldPrompt}>root@hemant:~$</span>
                  <span className={styles.fieldKey}>enter_subject</span>
                  <span className={styles.fieldColon}>:</span>
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="// optional"
                  disabled={status === 'sending' || status === 'success'}
                  suppressHydrationWarning
                />
              </div>

              {/* Message */}
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="contact-message">
                  <span className={styles.fieldPrompt}>root@hemant:~$</span>
                  <span className={styles.fieldKey}>enter_message</span>
                  <span className={styles.fieldColon}>:</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className={`${styles.input} ${styles.textarea}`}
                  placeholder={'// Your message here...'}
                  rows={5}
                  disabled={status === 'sending' || status === 'success'}
                  required
                  suppressHydrationWarning
                />
              </div>

              <div className={styles.formFooter}>
                <span className={styles.payloadNote}>
                  {`{ "content-type": "application/json", "charset": "utf-8" }`}
                </span>
                <button
                  type="submit"
                  className={`${styles.submitBtn} ${status === 'success' ? styles.submitBtnSuccess : ''}`}
                  disabled={status === 'sending' || status === 'success'}
                  id="contact-submit"
                  aria-label="Execute POST request to send message"
                >
                  {status === 'sending' && (
                    <><span className={styles.spinner} aria-hidden="true" /> Executing...</>
                  )}
                  {status === 'idle' && (
                    <><span className={styles.submitPrompt}>▶</span> EXECUTE POST REQUEST</>
                  )}
                  {status === 'success' && (
                    <><span aria-hidden="true">✓</span> 200 OK — Message Sent!</>
                  )}
                  {status === 'error' && (
                    <><span aria-hidden="true">✖</span> 500 — Retry</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
