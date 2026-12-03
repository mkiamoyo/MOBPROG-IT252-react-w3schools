import React from 'react';

const Header = () => {
    return (
        <>
            <style>{`
                /* Main Navigation Bar */
                .navbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 2rem;
                    background: linear-gradient(
                        120deg,
                        #003366,
                        #315e75
                    );
                    color: white;
                    border-bottom: 3px solid #f2a900;
                }

                /* Portfolio Logo */
                .logo {
                    color: #ffffff;
                    font-size: 1.4rem;
                    font-weight: bold;
                    text-decoration: none;
                    letter-spacing: 0.5px;
                }

                .logo span {
                    color: #f2a900;
                }

                /* Navigation Links */
                .navigation {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }

                .navigation a {
                    color: #ffffff;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }

                .navigation a:hover {
                    color: #a8e6cf;
                }

                /* Mobile Navigation */
                @media (max-width: 600px) {
                    .navbar {
                        flex-direction: column;
                        gap: 0.8rem;
                        padding: 1rem;
                    }

                    .navigation {
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 1rem;
                    }
                }
            `}</style>

            <header className="navbar">
                <a href="#home" className="logo">
                    My<span>Portfolio</span>
                </a>

                <nav className="navigation">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </nav>
            </header>
        </>
    );
};

export default Header;