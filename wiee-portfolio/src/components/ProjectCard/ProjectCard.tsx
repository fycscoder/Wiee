// src/components/ProjectCard/ProjectCard.tsx
import React, { useEffect, useState } from "react";
import styles from "./ProjectCard.module.scss";

interface Props {
  title: string;
  desc: string;
  tags: string[];
  images: string[];
}

const ProjectCard: React.FC<Props> = ({ title, desc, tags, images }) => {
  const [showModal, setShowModal] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0); // for card preview auto-slide
  const [currentIndex, setCurrentIndex] = useState(0); // for modal

  // Auto-rotate preview image every 2.5s
  useEffect(() => {
    const id = setInterval(() => {
      setPreviewIndex((p) => (p + 1) % images.length);
    }, 2500);
    return () => clearInterval(id);
  }, [images.length]);

  // When opening modal, start from the current preview image
  const openModal = () => {
    setCurrentIndex(previewIndex);
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const prev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((c) => (c - 1 + images.length) % images.length);
  };

  const next = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((c) => (c + 1) % images.length);
  };

  // keyboard navigation (left/right/esc) when modal open
  useEffect(() => {
    if (!showModal) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") closeModal();
      else if (ev.key === "ArrowLeft") prev();
      else if (ev.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showModal, images.length]);

  return (
    <>
      <div className={styles.card} onClick={openModal}>
        <div className={styles.previewWrapper}>
          <img
            src={images[previewIndex]}
            alt={title}
            className={styles.thumbnail}
          />
        </div>
        <h3>{title}</h3>
        <p className={styles.desc}>{desc}</p>
        <div className={styles.tags}>
          {tags.map((t) => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal} aria-label="Close">✕</button>

            <button className={`${styles.arrow} ${styles.prev}`} onClick={prev} aria-label="Previous">‹</button>
            <button className={`${styles.arrow} ${styles.next}`} onClick={next} aria-label="Next">›</button>

            <div className={styles.imageWrapper}>
              <img
                src={images[currentIndex]}
                alt={`${title} ${currentIndex + 1}`}
                className={styles.image}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
