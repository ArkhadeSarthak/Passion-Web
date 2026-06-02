import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Stats.module.css';

// Animated counter hook
const useCounter = (target, duration = 2000, isActive = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, isActive]);

  return count;
};

const StatItem = ({ value, label, suffix = '+', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const count = useCounter(value, 2000, isVisible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className={styles.statItem}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <span className={styles.value}>
        {count}{suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </motion.div>
  );
};

const Stats = () => {
  return (
    <section className={styles.stats} aria-label="Company statistics">
      <div className="container">
        <div className={styles.grid}>
          <StatItem value={232}  label="Happy Clients"       suffix="+" delay={0}    />
          <StatItem value={521}  label="Projects Delivered"  suffix="+" delay={0.1}  />
          <StatItem value={1463} label="Hours of Support"    suffix="+" delay={0.2}  />
          <StatItem value={15}   label="Hard Workers"        suffix="+"  delay={0.3}  />
        </div>
      </div>
    </section>
  );
};

export default Stats;
