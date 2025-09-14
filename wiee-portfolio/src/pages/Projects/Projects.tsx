// src/pages/Projects/Projects.tsx
import React from "react";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import styles from "./Projects.module.scss";

// --- Import all 34 images ---
import pic1 from "../../assets/picture1.png";
import pic2 from "../../assets/picture2.png";
import pic3 from "../../assets/picture3.png";
import pic4 from "../../assets/picture4.png";
import pic5 from "../../assets/picture5.png";
import pic6 from "../../assets/picture6.png";
import pic7 from "../../assets/picture7.png";
import pic8 from "../../assets/picture8.png";
import pic9 from "../../assets/picture9.png";
import pic10 from "../../assets/picture10.png";
import pic11 from "../../assets/picture11.png";
import pic12 from "../../assets/picture12.png";
import pic13 from "../../assets/picture13.png";
import pic14 from "../../assets/picture14.png";
import pic15 from "../../assets/picture15.png";
import pic16 from "../../assets/picture16.png";
import pic17 from "../../assets/picture17.png";
import pic18 from "../../assets/picture18.png";
import pic19 from "../../assets/picture19.png";
import pic20 from "../../assets/picture20.png";
import pic21 from "../../assets/picture21.png";
import pic22 from "../../assets/picture22.png";
import pic23 from "../../assets/picture23.png";
import pic24 from "../../assets/picture24.png";
import pic25 from "../../assets/picture25.png";
import pic26 from "../../assets/picture26.png";
import pic27 from "../../assets/picture27.png";
import pic28 from "../../assets/picture28.png";
import pic29 from "../../assets/picture29.png";
import pic30 from "../../assets/picture30.png";
import pic31 from "../../assets/picture31.png";
import pic32 from "../../assets/picture32.png";
import pic33 from "../../assets/picture33.png";
import pic34 from "../../assets/picture34.png";

// --- Define projects ---
const projects = [
  {
    title: "Branding",
    desc: "Creative branding solutions showcasing our design expertise.",
    images: [pic1, pic2, pic3, pic4, pic5],
    tags: ["Branding", "Identity"],
  },
  {
    title: "Logo Design",
    desc: "Unique and memorable logos crafted for diverse clients.",
    images: [pic6, pic7, pic8, pic9],
    tags: ["Logo", "Creativity"],
  },
  {
    title: "Brochure & Notebook",
    desc: "Elegant brochures and notebooks tailored to client needs.",
    images: [pic10, pic11, pic12, pic13, pic14, pic15, pic16, pic17],
    tags: ["Print", "Design"],
  },
  {
    title: "Social Media Marketing",
    desc: "Engaging creatives designed for impactful online presence.",
    images: [pic18, pic19, pic20, pic21, pic22],
    tags: ["Social Media", "Marketing"],
  },
  {
    title: "Flyers & Poster Events",
    desc: "Eye-catching flyers and posters for events and promotions.",
    images: [
      pic23, pic24, pic25, pic26, pic27, pic28,
      pic29, pic30, pic31, pic32, pic33, pic34
    ],
    tags: ["Flyers", "Posters", "Events"],
  },
];

const Projects: React.FC = () => {
  return (
    <section className={styles.projectsSection}>
      <div className="container">
        <h2 className="text-center mb-10">Projects</h2>
        <p className="text-center mb-12 text-lg text-gray-600">
          Let clients take a glimpse of our creations
        </p>
        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              desc={project.desc}
              tags={project.tags}
              images={project.images}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
