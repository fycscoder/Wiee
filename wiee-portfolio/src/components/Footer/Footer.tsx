// src/components/Footer/Footer.tsx
import React from 'react';
import styles from './Footer.module.scss';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div>© {new Date().getFullYear()} Wiee Creative Studio — Crafted with ❤️</div>
          <div className={styles.right}>
            <a href="/contact">Contact</a>
            <a href="/services">Services</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
