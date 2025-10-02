import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import styles from './Experience.module.css';

const Experience = () => {
  const experiences = [
  {
    title: 'Magang Quality Assurance',
    company: 'Politeknik Negeri Jember / Mitra Industri',
    location: 'Jember, Indonesia',
    duration: '2023',
    description: [
      'Melakukan pengujian manual dan otomatis pada aplikasi web serta mobile',
      'Menyusun test case & dokumentasi hasil pengujian',
      'Memberikan laporan bug kepada tim developer dan berdiskusi untuk perbaikan'
    ],
    technologies: ['Manual Testing', 'Postman', 'Jira', 'Git']
  },
  {
    title: 'Backend Developer (Freelance & Project Kampus)',
    company: 'Self Project & Academic',
    location: 'Jember, Indonesia',
    duration: '2022 - Sekarang',
    description: [
      'Membangun RESTful API menggunakan Node.js dan Express',
      'Mengelola database dengan MySQL ',
      'Mengimplementasikan autentikasi JWT dan middleware security',
      'Membuat sistem backend untuk aplikasi web, mobile, dan desktop project'
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT']
  }
];


  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Work Experience</h2>
          <p className={styles.subtitle}>
            My professional journey and the roles that shaped my career
          </p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <Briefcase size={20} />
              </div>
              
              <div className={styles.timelineContent}>
                <div className={styles.jobHeader}>
                  <div className={styles.jobInfo}>
                    <h3 className={styles.jobTitle}>{exp.title}</h3>
                    <div className={styles.companyInfo}>
                      <span className={styles.company}>{exp.company}</span>
                      <div className={styles.locationDuration}>
                        <span className={styles.location}>
                          <MapPin size={16} />
                          {exp.location}
                        </span>
                        <span className={styles.duration}>
                          <Calendar size={16} />
                          {exp.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <ul className={styles.descriptionList}>
                  {exp.description.map((item, itemIndex) => (
                    <li key={itemIndex} className={styles.descriptionItem}>
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className={styles.technologies}>
                  {exp.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;