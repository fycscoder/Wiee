// src/pages/Home/Home.tsx
import React from 'react';
import styles from './Home.module.scss';
import { motion } from 'framer-motion';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { Link } from 'react-router-dom';

// ✅ Import images directly from src/assets
import logo from "../../assets/logo.jpeg";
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
      <section className={`${styles.hero} section`}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.content}>
              <motion.h1 initial={{ x:-20, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:.5 }}>
                We build bold brands & digital experiences.
              </motion.h1>
              <motion.p initial={{ x:-10, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ delay:.15 }}>
                Wiee Creative Studio — crafting brand identities, marketing and digital products that convert.
              </motion.p>

              <div className={styles.ctas}>
                <Link to="/projects" className={styles.primary}>View Projects</Link>
                <Link to="/contact" className={styles.secondary}>Contact Us</Link>
              </div>
            </div>

            <motion.div className={styles.visual} initial={{ scale:0.98, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ delay:.25 }}>
              <div className={styles.card}>
                <img src={logo} alt="sample" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Services Section */}
      <section className="section">
  <div className="container">
    <h3 style={{textAlign:'center'}}>Our Platform's Top Services</h3>
    <div className={styles.servicesGrid}>

      <motion.div
        initial={{ y:50, opacity:0 }}
        whileInView={{ y:0, opacity:1 }}
        transition={{ duration:0.6 }}
      >
        <img
          src={brandImg}
          alt="Branding"
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', marginBottom: '12px' }}
        />
        <ServiceCard title="Branding & Identity" desc="Logos, visual systems and guidelines" />
      </motion.div>

      <motion.div
        initial={{ y:50, opacity:0 }}
        whileInView={{ y:0, opacity:1 }}
        transition={{ duration:0.6, delay:0.2 }}
      >
        <img
          src={webImg}
          alt="Web Design"
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', marginBottom: '12px' }}
        />
        <ServiceCard title="Web Design & Development" desc="Modern responsive websites" />
      </motion.div>

      <motion.div
        initial={{ y:50, opacity:0 }}
        whileInView={{ y:0, opacity:1 }}
        transition={{ duration:0.6, delay:0.4 }}
      >
        <img
          src={socialImg}
          alt="Social Media"
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', marginBottom: '12px' }}
        />
        <ServiceCard title="Social Media Management" desc="Strategy, content, ads" />
      </motion.div>

    </div>

    <div style={{textAlign:'center', marginTop:22}}>
      <Link to="/services" className={styles.viewAll}>Explore All Services</Link>
    </div>
  </div>
</section>
     {/* Selected Projects Section */}
      <section className="section">
        <div className="container">
          <h3 style={{textAlign:'center'}}>Selected Projects</h3>
          <div className={styles.projectsGrid}>
            {sampleProjects.map(p => <ProjectCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
