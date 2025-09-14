// src/pages/Services/Services.tsx
import React from "react";
import styles from "./Services.module.scss";
import ServiceCard from "../../components/ServiceCard/ServiceCard";

// ✅ FontAwesome (brands + solid)
import {
  FaFacebookF,
  FaGoogle,
  FaEnvelope,
  FaPaintBrush,
  FaClipboardList,
  FaFileAlt,
  FaPrint,
  FaRegNewspaper,
  FaCalendarCheck,
} from "react-icons/fa";

// ✅ Material Design Icons
import { MdSearch, MdOutlineBrandingWatermark } from "react-icons/md";

// ✅ Ionicons
import { IoIosMegaphone } from "react-icons/io";

const services = [
  {
    title: "Social Media Marketing",
    desc: "Boost visibility and engagement across social platforms.",
    icon: <FaFacebookF />,
  },
  {
    title: "Search Engine Optimisation (SEO)",
    desc: "Improve rankings and grow organic website traffic.",
    icon: <MdSearch />,
  },
  {
    title: "Email Marketing",
    desc: "Engage customers with targeted and personalized campaigns.",
    icon: <FaEnvelope />,
  },
  {
    title: "Branding",
    desc: "Build a unique and memorable identity for your business.",
    icon: <MdOutlineBrandingWatermark />,
  },
  {
    title: "Logo Designing",
    desc: "Custom, creative logos that represent your brand essence.",
    icon: <FaPaintBrush />,
  },
  {
    title: "Brand Positioning",
    desc: "Strategic placement to stand out in competitive markets.",
    icon: <FaClipboardList />,
  },
  {
    title: "Leaflets",
    desc: "Eye-catching leaflet designs to promote your business.",
    icon: <FaFileAlt />,
  },
  {
    title: "Brochure Designing & Printing",
    desc: "Professional brochures to showcase your products & services.",
    icon: <FaPrint />,
  },
  {
    title: "Print Advertising",
    desc: "Creative print ads for newspapers, magazines & more.",
    icon: <FaRegNewspaper />,
  },
  {
    title: "Event Management",
    desc: "Plan and execute impactful corporate & social events.",
    icon: <FaCalendarCheck />,
  },
  {
    title: "Google AdWords",
    desc: "Targeted PPC campaigns for higher conversions.",
    icon: <FaGoogle />,
  },
  {
    title: "Digital Advertising",
    desc: "Creative ad strategies for search, display & social media.",
    icon: <IoIosMegaphone />,
  },
];

const Services: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <h2>Our Services</h2>
        <p className={styles.lead}>
          "We Do Everthing To Make Our Clients' Reach Far And Wide..."
        </p>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              title={s.title}
              desc={s.desc}
              icon={s.icon}
              delay={i * 0.15} // stagger animation
            />
          ))}
        </div>

        <div style={{ marginTop: 28, textAlign: "center" }}>
          <a className={styles.cta} href="/contact">
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
