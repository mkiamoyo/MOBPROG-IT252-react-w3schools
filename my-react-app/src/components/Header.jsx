
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = ({ darkMode, onToggleTheme }) => {
    return (
        <header className={styles.navbar}>

            {/* Portfolio Logo */}
            <Link to="/" className={styles.logo}>
                Mari <span>Portfolio</span>
            </Link>

            {/* Navigation Links */}
            <nav className={styles.navigation}>
                <Link to="/">Projects</Link>

                <Link to="/contact">Contact</Link>

                {/* Dark / Light Mode */}
                <button
                    className={styles.themeButton}
                    onClick={onToggleTheme}
                >
                    {darkMode ? '☀️ Light' : '🌙 Dark'}
                </button>
            </nav>

        </header>
    );
};

export default Header;
