import React from "react";
import { User, Award, Coffee, Heart } from "lucide-react";
import styles from "./About.module.css";
import profile from "../../assets/projects/profile.jpg";

const About = () => {
  const stats = [
    { label: "Years of Experience", value: "3+", icon: <Award size={24} /> },
    { label: "Projects Completed", value: "50+", icon: <Coffee size={24} /> },
    { label: "Happy Clients", value: "25+", icon: <Heart size={24} /> },
    { label: "Technologies", value: "15+", icon: <User size={24} /> },
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <h2 className={styles.title}>About Me</h2>
            <div className={styles.textContent}>
              <p className={styles.paragraph}>
                Saya adalah mahasiswa Politeknik Negeri Jember jurusan Teknologi
                Informasi yang memiliki minat besar di bidang pengembangan
                aplikasi. Sejak awal perkuliahan, saya aktif mengembangkan
                berbagai proyek, baik berupa aplikasi website, mobile, maupun
                desktop.
              </p>
              <p className={styles.paragraph}>
                Saya terbiasa menggunakan teknologi modern, khususnya JavaScript
                dengan framework seperti React dan Node.js. Selain itu, saya
                juga terus belajar teknologi baru untuk mengasah keterampilan
                dan menghadapi tantangan dalam dunia pemrograman.
              </p>
              <p className={styles.paragraph}>
                Tujuan saya adalah menciptakan aplikasi yang tidak hanya
                berfungsi dengan baik, tetapi juga memberikan pengalaman terbaik
                bagi penggunanya. Di luar coding, saya senang mengeksplorasi
                tren teknologi terbaru, mengerjakan proyek kolaboratif, dan
                terus meningkatkan pemahaman tentang arsitektur perangkat lunak.
              </p>
            </div>
          </div>

          <div className={styles.aboutImage}>
            <div className={styles.imageContainer}>
              <img
                src={profile}
                alt="Profile"
                className={styles.profileImage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
