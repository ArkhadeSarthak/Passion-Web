import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { FiTwitter, FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi';
import styles from './Team.module.css';

const teamMembers = [
  {
    name: 'Walter White',
    role: 'Chief Executive Officer',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Sarah Jhonson',
    role: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'William Anderson',
    role: 'CTO',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Amanda Jepson',
    role: 'Accountant',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  }
];

const Team = () => {
  return (
    <section id="team" className="section-padding bg-muted">
      <div className="container">
        <SectionTitle title="Our Team" subtitle="Meet the Experts" />
        
        <div className={styles.grid}>
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} className={styles.image} loading="lazy" />
                <div className={styles.socials}>
                  <a href="#" aria-label="Twitter"><FiTwitter /></a>
                  <a href="#" aria-label="Facebook"><FiFacebook /></a>
                  <a href="#" aria-label="Instagram"><FiInstagram /></a>
                  <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
                </div>
              </div>
              <div className={styles.info}>
                <h4>{member.name}</h4>
                <span>{member.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
