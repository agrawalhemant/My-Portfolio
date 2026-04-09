'use client';

import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <span className={styles.mono} aria-hidden="true">~/hemant</span>
            <span className={styles.sep} aria-hidden="true"> · </span>
            <span className={styles.copy}>© {year} Hemant Agrawal. All rights reserved.</span>
          </div>
          <div className={styles.right}>
            <span className={styles.built}>
              Built with{' '}
              <span className={styles.techTag}>Next.js</span>
              {' & '}
              <span className={styles.techTag}>.NET 💜</span>
            </span>
          </div>
        </div>
        <div className={styles.codeLine}>
          <span className={styles.codeComment}>// status: deployed · env: production · uptime: 99.99%</span>
        </div>
      </div>
    </footer>
  );
}
