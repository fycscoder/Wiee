// src/pages/Home/Home.tsx
import React from 'react';
import styles from './Home.module.scss';
import { motion } from 'framer-motion';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { Link } from 'react-router-dom';

// Assets
import logoVideo from "../../assets/logo.mp4";
import picture3 from "../../assets/picture3.png";
import picture15 from "../../assets/picture15.png";
import picture32 from "../../assets/picture32.png";

// Service images
import brandImg from "../../assets/brand.jpeg";
import webImg from "../../assets/web.jpeg";
import socialImg from "../../assets/social.jpeg";

const sampleProjects = [
  {
    title: 'Branding Project',
    images: [picture3],
    tags: ['Branding', 'UI/UX'],
    desc: 'Complete identity and website'
  },
  {
    title: 'Brochure and Notebook Project',
    images: [picture15],
    tags: ['Print', 'Design'],
    desc: 'Creative brochure and notebook design'
  },
  {
    title: 'Flyers and Posters Project',
    images: [picture32],
    tags: ['Marketing', 'Graphics'],
    desc: 'Eye-catching flyers and posters'
  },
];

const Home: React.FC = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className={`${styles.hero} section`}>
        <div className="container">
          <div className={styles.grid}>

            <div className={styles.content}>
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                We build bold brands & digital experiences.
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                Wiee Creative Studio — crafting brand identities,
                marketing and digital products that convert.
              </motion.p>

              <div className={styles.ctas}>
                <Link to="/projects" className={styles.primary}>View Projects</Link>
                <Link to="/contact" className={styles.secondary}>Contact Us</Link>
              </div>
            </div>

            {/* VIDEO LOGO */}
            <motion.div
              className={styles.visual}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <video
                src={logoVideo}
                autoPlay
                muted
                loop
                playsInline
                className={styles.logoVideo}
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section">
        <div className="container">
          <h3 className={styles.center}>Our Platform's Top Services</h3>

          <div className={styles.servicesGrid}>
            <motion.div whileInView={{ y: 0, opacity: 1 }} initial={{ y: 40, opacity: 0 }}>
              <img src={brandImg} alt="Branding" />
              <ServiceCard title="Branding & Identity" desc="Logos, visual systems and guidelines" />
            </motion.div>

            <motion.div whileInView={{ y: 0, opacity: 1 }} initial={{ y: 40, opacity: 0 }}>
              <img src={webImg} alt="Web Design" />
              <ServiceCard title="Web Design & Development" desc="Modern responsive websites" />
            </motion.div>

            <motion.div whileInView={{ y: 0, opacity: 1 }} initial={{ y: 40, opacity: 0 }}>
              <img src={socialImg} alt="Social Media" />
              <ServiceCard title="Social Media Management" desc="Strategy, content, ads" />
            </motion.div>
          </div>

          <div className={styles.center}>
            <Link to="/services" className={styles.viewAll}>Explore All Services</Link>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section">
        <div className="container">
          <h3 className={styles.center}>Selected Projects</h3>

          <div className={styles.projectsGrid}>
            {sampleProjects.map(p => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
