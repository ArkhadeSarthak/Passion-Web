import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { FiMonitor, FiCode, FiSmartphone, FiTrendingUp, FiShield, FiCpu } from 'react-icons/fi';
import styles from './Services.module.css';

const services = [
  {
    icon: <FiMonitor />,
    title: 'Web Design',
    description: 'Creating beautiful, responsive, and user-centric web interfaces that engage and delight.'
  },
  {
    icon: <FiCode />,
    title: 'Web Development',
    description: 'Robust front-end and back-end development using the latest modern web technologies.'
  },
  {
    icon: <FiSmartphone />,
    title: 'Mobile Apps',
    description: 'Cross-platform mobile applications that provide native-like experiences.'
  },
  {
    icon: <FiTrendingUp />,
    title: 'SEO Optimization',
    description: 'Data-driven strategies to improve your search rankings and drive organic traffic.'
  },
  {
    icon: <FiShield />,
    title: 'Cyber Security',
    description: 'Comprehensive security audits and implementation to protect your digital assets.'
  },
  {
    icon: <FiCpu />,
    title: 'Cloud Solutions',
    description: 'Scalable cloud architecture design and deployment for enterprise applications.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Services = () => {
  return (
    <section id="services" className="section-padding">
      <div className="container">
        <SectionTitle title="Our Services" subtitle="What We Do" />
        
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants} className={styles.card}>
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
