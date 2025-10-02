import React from "react";
import { ExternalLink, Github, Eye } from "lucide-react";
import styles from "./Projects.module.css";
import laundryImg from "../../assets/projects/laundry.jpg";
import billiardPhpImg from "../../assets/projects/billiard.jpg";
import onionDiseaseImg from "../../assets/projects/bawang.jpg";
import presensi from "../../assets/projects/presensi.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Manajemen Laundry (Desktop App)",
      description:
        "Aplikasi desktop untuk manajemen laundry dengan fitur pencatatan transaksi, manajemen pelanggan, dan laporan keuangan harian/bulanan.",
      image: laundryImg,
      technologies: ["Java", "MySQL", "Swing/JavaFX"],
      features: [
        "Manajemen pelanggan & transaksi",
        "Input dan update status laundry",
        "Laporan keuangan otomatis",
        "User-friendly desktop interface",
      ],
      github: "https://github.com/username/laundry-app", // ganti dengan linkmu
      demo: null,
    },
    {
      title: "Booking Billiard (PHP Native)",
      description:
        "Sistem reservasi meja billiard berbasis web menggunakan PHP Native dengan CRUD sederhana.",
      image: billiardPhpImg,
      technologies: ["PHP", "MySQL", "Bootstrap"],
      features: [
        "Booking meja billiard online",
        "Manajemen pengguna",
        "Riwayat booking",
        "Responsive web design",
      ],
      github: "https://github.com/username/billiard-php", // ganti
      demo: null,
    },
    {
      title: "Booking Billiard (Laravel & Flutter)",
      description:
        "Aplikasi booking meja billiard dengan backend Laravel dan mobile app Flutter untuk memudahkan reservasi.",
      image: billiardPhpImg,
      technologies: ["Laravel", "Flutter", "MySQL", "REST API"],
      features: [
        "Integrasi web & mobile",
        "User authentication",
        "Real-time booking status",
        "Notifikasi push di mobile app",
      ],
      github: "https://github.com/username/billiard-app", // ganti
      demo: null,
    },
    {
      title: "Sistem Pakar Diagnosa Penyakit Bawang Merah",
      description:
        "Sistem pakar berbasis web menggunakan Laravel untuk membantu petani mendiagnosa penyakit pada bawang merah.",
      image: onionDiseaseImg,
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
      features: [
        "Diagnosa penyakit bawang merah",
        "Rule-based system (sistem pakar)",
        "Database gejala & solusi",
        "Laporan hasil diagnosa",
      ],
      github: "https://github.com/username/onion-disease-expert", // ganti
      demo: null,
    },
    {
      title: "Aplikasi Presensi Berbasis Lokasi (Flutter)",
      description:
        "Aplikasi mobile presensi menggunakan Flutter dengan validasi lokasi berbasis GPS.",
      image: presensi,
      technologies: ["Flutter", "Firebase/REST API", "Google Maps API"],
      features: [
        "Login & manajemen akun",
        "Presensi berbasis lokasi GPS",
        "Riwayat presensi",
        "Integrasi dengan backend",
      ],
      github: "https://github.com/username/flutter-attendance", // ganti
      demo: null,
    },
  ];

  const getProjectImage = (imageName) => {
    const gradients = {
      ecommerce: "from-blue-400 to-purple-500",
      taskmanager: "from-green-400 to-blue-500",
      weather: "from-yellow-400 to-orange-500",
      social: "from-pink-400 to-red-500",
      lms: "from-indigo-400 to-purple-500",
      crypto: "from-orange-400 to-yellow-500",
    };

    return `bg-gradient-to-br ${
      gradients[imageName] || "from-gray-400 to-gray-600"
    }`;
  };

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Featured Projects</h2>
          <p className={styles.subtitle}>
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.projectImg}
                />
                <div className={styles.projectOverlay}>
                  <div className={styles.projectActions}>
                    {project.demo && (
                      <a
                        href={project.demo}
                        className={styles.actionButton}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Demo"
                      >
                        <Eye size={18} />
                      </a>
                    )}
                    <a
                      href={project.github}
                      className={styles.actionButton}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Code"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Konten project */}
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>
                  {project.description}
                </p>

                <div className={styles.projectFeatures}>
                  <h4 className={styles.featuresTitle}>Key Features:</h4>
                  <ul className={styles.featuresList}>
                    {project.features
                      .slice(0, 3)
                      .map((feature, featureIndex) => (
                        <li key={featureIndex} className={styles.featureItem}>
                          {feature}
                        </li>
                      ))}
                  </ul>
                </div>

                <div className={styles.projectTechs}>
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.projectLinks}>
                  {project.demo && (
                    <a
                      href={project.demo}
                      className={styles.primaryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.github}
                    className={styles.secondaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
