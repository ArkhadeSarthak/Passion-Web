import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import styles from './Button.module.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className,
  as: Component = 'button',
  ...props 
}) => {
  return (
    <Component 
      className={clsx(
        styles.btn, 
        styles[`btn-${variant}`], 
        styles[`btn-${size}`],
        className
      )}
      {...props}
    >
      <motion.span
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={styles.content}
      >
        {children}
      </motion.span>
    </Component>
  );
};

export default Button;
