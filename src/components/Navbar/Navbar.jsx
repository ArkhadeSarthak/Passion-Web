import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import clsx from 'clsx';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home',      to: 'hero' },
    { name: 'About',     to: 'about' },
    { name: 'Services',  to: 'services' },
    { name: 'Portfolio', to: 'portfolio' },
    { name: 'Team',      to: 'team' },
    { name: 'Contact',   to: 'contact' },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={clsx(styles.backdrop, { [styles.backdropVisible]: isMenuOpen })}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <header className={clsx(styles.header, { [styles.scrolled]: isScrolled })}>
        <div className={clsx('container', styles.navContainer)}>

          <div className={styles.logo}>
            <Link to="hero" smooth={true} duration={500} offset={-80} style={{ cursor: 'pointer' }}>
              <span>Passion</span>
            </Link>
          </div>

          <nav
            ref={navRef}
            className={clsx(styles.nav, { [styles.open]: isMenuOpen })}
            aria-label="Main navigation"
          >
            {/* Close button inside drawer */}
            <button
              className={styles.drawerClose}
              onClick={closeMenu}
              aria-label="Close navigation"
            >
              <FiX size={24} />
            </button>

            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.to} className={styles.navItem}>
                  <Link
                    activeClass={styles.active}
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    onClick={closeMenu}
                    className={styles.navLink}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Navigation"
            aria-expanded={isMenuOpen}
          >
            <FiMenu size={24} />
          </button>

        </div>
      </header>
    </>
  );
};

export default Navbar;

