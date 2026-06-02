import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    content: 'Passion has completely transformed how we do business. Their innovative approach and dedication to quality are unmatched.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Marketing Director',
    content: 'The team delivered our project ahead of schedule and the results exceeded our expectations. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Startup Founder',
    content: 'Working with them was a breeze. They understood our vision perfectly and translated it into a beautiful digital experience.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="section-padding">
      <div className="container">
        <SectionTitle title="Testimonials" subtitle="What They Say" />
        
        <div className={styles.sliderContainer}>
          <button className={styles.navBtn} onClick={prevSlide} aria-label="Previous">
            <FiChevronLeft />
          </button>

          <div className={styles.sliderWrapper}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className={styles.slide}
              >
                <div className={styles.imageWrapper}>
                  <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} loading="lazy" />
                </div>
                <p className={styles.content}>"{testimonials[currentIndex].content}"</p>
                <h4 className={styles.name}>{testimonials[currentIndex].name}</h4>
                <span className={styles.role}>{testimonials[currentIndex].role}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className={styles.navBtn} onClick={nextSlide} aria-label="Next">
            <FiChevronRight />
          </button>
        </div>
        
        <div className={styles.dots}>
          {testimonials.map((_, idx) => (
            <button 
              key={idx} 
              className={`${styles.dot} ${idx === currentIndex ? styles.activeDot : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
