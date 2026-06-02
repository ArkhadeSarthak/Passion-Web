import React from 'react';
import { Link } from 'react-scroll';
import { FiTwitter, FiFacebook, FiInstagram, FiLinkedin, FiChevronRight } from 'react-icons/fi';
import Button from '../../components/Button/Button';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className="container">
          <div className={styles.grid}>
            
            <div className={styles.colInfo}>
              <h3 className={styles.logo}>Passion</h3>
              <p>
                A108 Adam Street <br />
                New York, NY 535022<br />
                United States <br /><br />
                <strong>Phone:</strong> +1 5589 55488 55<br />
                <strong>Email:</strong> info@example.com
              </p>
            </div>

            <div className={styles.colLinks}>
              <h4>Useful Links</h4>
              <ul>
                <li><FiChevronRight className={styles.bullet} /> <Link to="hero" smooth={true} duration={500}>Home</Link></li>
                <li><FiChevronRight className={styles.bullet} /> <Link to="about" smooth={true} duration={500}>About us</Link></li>
                <li><FiChevronRight className={styles.bullet} /> <Link to="services" smooth={true} duration={500}>Services</Link></li>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Terms of service</a></li>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Privacy policy</a></li>
              </ul>
            </div>

            <div className={styles.colLinks}>
              <h4>Our Services</h4>
              <ul>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Web Design</a></li>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Web Development</a></li>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Product Management</a></li>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Marketing</a></li>
                <li><FiChevronRight className={styles.bullet} /> <a href="#">Graphic Design</a></li>
              </ul>
            </div>

            <div className={styles.colNewsletter}>
              <h4>Join Our Newsletter</h4>
              <p>Tamen quem nulla quae legam multos aute sint culpa legam noster magna</p>
              <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your Email" required />
                <Button type="submit" size="sm">Subscribe</Button>
              </form>
            </div>

          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className="container">
          <div className={styles.bottomContent}>
            <div className={styles.copyright}>
              &copy; Copyright <strong><span>Passion</span></strong>. All Rights Reserved
            </div>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}><FiTwitter /></a>
              <a href="#" className={styles.socialLink}><FiFacebook /></a>
              <a href="#" className={styles.socialLink}><FiInstagram /></a>
              <a href="#" className={styles.socialLink}><FiLinkedin /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
