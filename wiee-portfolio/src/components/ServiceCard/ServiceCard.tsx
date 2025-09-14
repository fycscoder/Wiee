// src/components/ServiceCard/ServiceCard.tsx
import React from "react";
import styles from "./ServiceCard.module.scss";

interface ServiceCardProps {
  title: string;
  desc: string;
  icon?: React.ReactNode;
  delay?: number; // ⬅️ new prop
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, desc, icon, delay }) => {
  return (
    <div 
      className={styles.card} 
      style={{ animationDelay: `${delay}s` }} // ⬅️ apply stagger
    >
      <div className={styles.icon}>{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
};

export default ServiceCard;
