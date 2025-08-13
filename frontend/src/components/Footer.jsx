import React from 'react';
import { Link } from 'react-router-dom';
import logo from '@images/logos/upload.png';
import '@styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Logo with 3D animation */}
                <div className="footer-logo-container">
                    <Link to="/" className="footer-link3D">
                        <img
                            src={logo}
                            alt="InEvent Logo"
                            className="footer-logo"
                        />
                    </Link>
                </div>

                {/* Copyright content */}
                <div className="footer-content">
                    <p className="copyright-text">
                        © 2025 InEvent - Hệ thống quản lý sự kiện nội bộ
                    </p>
                </div>

                {/* Footer navigation */}
                <nav className="footer-nav">
                    <ul className="footer-nav-list">
                        <li className="footer-nav-item">
                            <Link to="/terms" className="footer-nav-link">
                                Điều khoản sử dụng
                            </Link>
                        </li>
                        <li className="footer-nav-item">
                            <Link to="/support" className="footer-nav-link">
                                Hỗ trợ
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;