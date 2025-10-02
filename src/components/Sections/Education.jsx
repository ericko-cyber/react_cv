import React from "react";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import styles from "./Education.module.css";

const Education = () => {
  const educations = [
    {
      degree: "D4 Teknik Informatika",
      institution: "Politeknik Negeri Jember",
      location: "Jember, Indonesia",
      duration: "2023 - Sekarang",
      gpa: null,
      description: [
        "Sedang menempuh pendidikan lanjutan setelah D3",
        "Fokus pada pengembangan aplikasi berbasis web, mobile, dan desktop",
        "Aktif mengerjakan berbagai project akademik maupun mandiri",
      ],
      achievements: [],
    },
    {
      degree: "D3 Manajemen Informatika",
      institution: "Politeknik Negeri Jember",
      location: "Jember, Indonesia",
      duration: "2020 - 2023",
      gpa: null, // bisa ditambahkan kalau ada
      description: [
        "Mempelajari dasar pemrograman, basis data, dan jaringan komputer",
        "Mengembangkan project aplikasi sebagai tugas akhir",
        "Mengikuti kegiatan praktikum dan riset terapan di bidang teknologi informasi",
      ],
      achievements: [],
    },
  ];

  const certifications = [
    {
      name: "Vocational School Graduate Academy (VSGA) - Junior Cyber Security",
      issuer: "Kementerian Komunikasi dan Informatika Republik Indonesia",
      year: "2023",
      credentialId: null,
    },
  ];

  return (
    <section id="education" className={styles.education}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Education & Certifications</h2>
          <p className={styles.subtitle}>
            My academic background and professional certifications
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.educationSection}>
            <h3 className={styles.sectionTitle}>
              <GraduationCap className={styles.sectionIcon} />
              Education
            </h3>

            <div className={styles.educationList}>
              {educations.map((edu, index) => (
                <div key={index} className={styles.educationCard}>
                  <div className={styles.eduHeader}>
                    <div className={styles.eduInfo}>
                      <h4 className={styles.degree}>{edu.degree}</h4>
                      <div className={styles.institution}>
                        {edu.institution}
                      </div>
                      <div className={styles.eduDetails}>
                        <span className={styles.location}>
                          <MapPin size={16} />
                          {edu.location}
                        </span>
                        <span className={styles.duration}>
                          <Calendar size={16} />
                          {edu.duration}
                        </span>
                        {edu.gpa && (
                          <span className={styles.gpa}>GPA: {edu.gpa}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <ul className={styles.descriptionList}>
                    {edu.description.map((item, itemIndex) => (
                      <li key={itemIndex} className={styles.descriptionItem}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {edu.achievements && (
                    <div className={styles.achievements}>
                      <h5 className={styles.achievementsTitle}>
                        Achievements:
                      </h5>
                      <div className={styles.achievementsList}>
                        {edu.achievements.map((achievement, achIndex) => (
                          <span
                            key={achIndex}
                            className={styles.achievementTag}
                          >
                            <Award size={14} />
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.certificationsSection}>
            <h3 className={styles.sectionTitle}>
              <Award className={styles.sectionIcon} />
              Certifications
            </h3>

            <div className={styles.certificationsList}>
              {certifications.map((cert, index) => (
                <div key={index} className={styles.certificationCard}>
                  <div className={styles.certIcon}>
                    <Award size={20} />
                  </div>
                  <div className={styles.certInfo}>
                    <h4 className={styles.certName}>{cert.name}</h4>
                    <div className={styles.certIssuer}>{cert.issuer}</div>
                    <div className={styles.certDetails}>
                      <span className={styles.certYear}>Year: {cert.year}</span>
                      <span className={styles.certId}>
                        ID: {cert.credentialId}
                      </span>
                    </div>
                  </div>
                  <div className={styles.certBadge}>
                    <span className={styles.verified}>Verified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
