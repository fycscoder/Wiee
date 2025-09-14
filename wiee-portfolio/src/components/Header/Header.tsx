// src/components/Header/Header.tsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.scss';
import logo from '../../assets/logo.jpeg';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.brand}>
            <img src={logo} alt="Wiee Logo" />
            <span className={styles.title}>Creative Studio</span>
          </div>

          <nav className={`${styles.nav} ${open ? styles.open : ''}`}>
            <NavLink to="/" className={({isActive}) => isActive ? styles.active : ''}>Home</NavLink>
            <NavLink to="/services" className={({isActive}) => isActive ? styles.active : ''}>Services</NavLink>
            <NavLink to="/projects" className={({isActive}) => isActive ? styles.active : ''}>Projects</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? styles.active : ''}>About</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? styles.active : ''}>Contact</NavLink>
            <NavLink to="/contact" className={styles.cta}>Get Started</NavLink>
          </nav>

          <button className={styles.burger} onClick={() => setOpen(v => !v)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
