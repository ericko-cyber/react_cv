import React from "react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import styles from "./Hero.module.css";
import profile from "../../assets/projects/profile.jpg";

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <div className={styles.greeting}>Halo, Perkenalkan Saya</div>
            <h1 className={styles.name}>
              Ihya <span className={styles.highlight}>Ulumuddin</span>
            </h1>
            <h2 className={styles.title}>Full Stack Developer</h2>
            <p className={styles.description}>
              Saya senang membuat aplikasi web yang sederhana, responsif, dan
              mudah digunakan. Selalu bersemangat untuk belajar, berkembang, dan
              berbagi pengetahuan.
            </p>

            <div className={styles.socialLinks}>
              <a
                href="https://github.com"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} />
              </a>
              <a href="mailto:john@example.com" className={styles.socialLink}>
                <Mail size={20} />
              </a>
            </div>

            <div className={styles.heroButtons}>
              <button
                onClick={() => scrollToSection("contact")}
                className={styles.primaryButton}
              >
                Get In Touch
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={styles.secondaryButton}
              >
                View Projects
              </button>
            </div>
          </div>

          <div className={styles.heroImage}>
            <div className={styles.imageContainer}>
              <img
                src={profile}
                alt="Profile"
                className={styles.profileImage}
              />
              <div className={styles.imageOverlay}></div>
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollToSection("about")}
          className={styles.scrollDown}
        >
          <ArrowDown size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
