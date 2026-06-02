import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Button from '../../components/Button/Button';
import { FiCheckCircle } from 'react-icons/fi';
import styles from './About.module.css';

const About = () => {
  const features = [
    "Innovative digital strategies tailored for growth",
    "Expert team of developers and designers",
    "Commitment to quality and timeline delivery"
  ];

  return (
    <section id="about" className="section-padding bg-muted">
      <div className="container">
        <SectionTitle title="About Us" subtitle="Who We Are" />
        
        <div className={styles.grid}>
          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
              alt="Team collaborating" 
              className={styles.image} 
              loading="lazy"
            />
            <div className={styles.experienceBadge}>
              <span className={styles.years}>10+</span>
              <span className={styles.text}>Years of Experience</span>
            </div>
          </motion.div>
          
          <motion.div 
            className={styles.content}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className={styles.heading}>Transforming Ideas Into Reality Since 2015</h3>
            <p className={styles.paragraph}>
              Our journey began with a simple vision: to bridge the gap between cutting-edge technology and human-centered design. Today, we've grown into a trusted partner for companies seeking to transform their digital presence and accelerate their growth.
            </p>
            <p className={styles.paragraph}>
              Through collaborative partnerships and innovative solutions, we've helped hundreds of organizations achieve their goals while building lasting relationships founded on trust, transparency, and exceptional results.
            </p>
            
            <ul className={styles.featureList}>
              {features.map((feature, idx) => (
                <li key={idx} className={styles.featureItem}>
                  <FiCheckCircle className={styles.checkIcon} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Button>Discover Our Work</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
