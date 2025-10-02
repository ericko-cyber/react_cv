import React from 'react';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Tentang', id: 'about' },
    { name: 'Keahlian', id: 'skills' },
    { name: 'Pengalaman', id: 'experience' },
    { name: 'Proyek', id: 'projects' },
    { name: 'Kontak', id: 'contact' }
  ];

  const socialLinks = [
    { icon: <Github size={20} />, url: 'https://github.com/ihya-username', label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: 'https://linkedin.com/in/ihya-username', label: 'LinkedIn' },
    { icon: <Mail size={20} />, url: 'mailto:ihya@example.com', label: 'Email' }
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          {/* Brand Section */}
          <div className={styles.footerSection}>
            <div className={styles.brand}>
              <h3 className={styles.brandName}>Ihya Ulumuddin</h3>
              <p className={styles.brandTagline}>
                Full Stack Developer yang senang membangun aplikasi web, mobile, dan desktop
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Navigasi Cepat</h4>
            <nav className={styles.footerNav}>
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.id)}
                  className={styles.footerLink}
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact CTA */}
          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Mari Terhubung</h4>
            <p className={styles.sectionDescription}>
              Terbuka untuk kolaborasi, peluang magang, atau project baru yang menarik.
            </p>
            <button 
              onClick={() => scrollToSection('contact')}
              className={styles.ctaButton}
            >
              Hubungi Saya
            </button>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            <p>
              © {currentYear} Ihya Ulumuddin. Dibuat dengan{' '}
              <Heart size={16} className={styles.heartIcon} /> menggunakan React & CSS Modules
            </p>
          </div>
          <button onClick={scrollToTop} className={styles.backToTop}>
            <ArrowUp size={20} />
            <span className={styles.backToTopText}>Kembali ke Atas</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
