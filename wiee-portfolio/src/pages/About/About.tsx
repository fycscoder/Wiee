// src/pages/About/About.tsx
import React from "react";
import styles from "./About.module.scss";
import { FaBullseye, FaLightbulb, FaUsers, FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>About Wiee Creative Studio</h1>
          <p className={styles.heroSubtitle}>
            Crafting innovative, practical & impactful marketing solutions for
            your brand.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.lead}>
            We are a bunch of young, energetic, and hyper-creative professionals
            brimming with fresh ideas. With 8+ years of combined experience in
            advertising, we specialize in social media marketing, designing,
            photography, event management, and web development. Our goal is to
            craft innovative marketing and advertising strategies that achieve
            both short and long-term goals for our clients.
          </p>

          {/* Grid Layout with staggered animation */}
          <motion.div
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Vision */}
            <motion.div className={styles.card} variants={cardVariants}>
              <h3>
                <FaLightbulb className="text-yellow-500 text-2xl" />
                Our Vision
              </h3>
              <p>
                To create effective marketing solutions for our clients. Our
                business ideas complement this vision by offering a wide range
                of well-designed, practical, and cost-effective marketing
                inputs, infused with passion and creativity.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div className={styles.card} variants={cardVariants}>
              <h3>
                <FaBullseye className="text-red-500 text-2xl" />
                Our Mission
              </h3>
              <p>
                We seek to help our clients succeed by creating and growing
                their customer and member relationships. Through innovative
                strategies, education, support, and know-how, we empower brands
                to connect with audiences in meaningful ways.
              </p>
            </motion.div>

            {/* Approach */}
            <motion.div className={styles.card} variants={cardVariants}>
              <h3>
                <FaRocket className="text-blue-500 text-2xl" />
                Our Approach
              </h3>
              <p>
                Research → Strategy → Creative → Measure. We design campaigns
                that align with client requirements and budgets, ship fast, and
                iterate based on data for maximum impact.
              </p>
            </motion.div>

            {/* USP */}
            <motion.div className={styles.card} variants={cardVariants}>
              <h3>
                <FaUsers className="text-green-500 text-2xl" />
                Our USP
              </h3>
              <p>
                Formulating complete marketing and advertising strategies
                innovatively to achieve both short and long-term goals of our
                clients. We craft strategies and campaigns while keeping in mind
                client requirements and budget.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
