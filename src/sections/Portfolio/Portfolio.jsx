import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import clsx from 'clsx';
import { FiPlus, FiLink } from 'react-icons/fi';
import styles from './Portfolio.module.css';

const portfolioItems = [
  { id: 1, title: 'App 1', category: 'app', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Web 3', category: 'web', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'App 2', category: 'app', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Card 2', category: 'card', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Web 2', category: 'web', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'App 3', category: 'app', image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&q=80&w=800' }
];

const filters = [
  { label: 'All', value: 'all' },
  { label: 'App', value: 'app' },
  { label: 'Card', value: 'card' },
  { label: 'Web', value: 'web' }
];

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="section-padding bg-muted">
      <div className="container">
        <SectionTitle title="Our Portfolio" subtitle="What We've Done" />
        
        <div className={styles.filters}>
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={clsx(styles.filterBtn, { [styles.active]: filter === f.value })}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className={styles.grid}>
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className={styles.portfolioItem}
              >
                <div className={styles.imageWrapper}>
                  <img src={item.image} alt={item.title} className={styles.image} loading="lazy" />
                  <div className={styles.overlay}>
                    <div className={styles.info}>
                      <h4>{item.title}</h4>
                      <p>{item.category}</p>
                    </div>
                    <div className={styles.links}>
                      <button className={styles.linkBtn} aria-label="Zoom"><FiPlus /></button>
                      <button className={styles.linkBtn} aria-label="Details"><FiLink /></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
