import React from 'react';

// Import CSS Module for scoped styling
import styles from './Header.module.css';

// Header component for Mari's personal portfolio
function Header() {
  return (
    // Main navigation section
    <header className={styles.navbar}>

      {/* Personal portfolio branding */}
      <a href="#home" className={styles.logo}>
        Mari Krisha<span> ✦</span>
      </a>

      {/* Navigation links */}
      <nav className={styles.navigation}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

    </header>
  );
}

// Export Header for reuse in other components
export default Header;
