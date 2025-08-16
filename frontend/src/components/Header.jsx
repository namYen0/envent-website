import { Link, useNavigate } from 'react-router-dom';
import "@styles/Header.css";
import logo from '@images/logos/upload.png';
import React, { useState, useEffect } from 'react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showUserInfo, setShowUserInfo] = useState(false); // trạng thái mở modal
    const [user, setUser] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Lấy thông tin user từ localStorage
        const username = localStorage.getItem("username");
        const role = localStorage.getItem("role");
        if (username && role) {
            setUser({ username, role });
        }
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <>
            <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="header-container">
                    {/* Logo */}
                    <div className="logo-container">
                        <Link to="/" className="logo-link">
                            <img
                                src={logo}
                                alt="Website Logo"
                                className="logo"
                            />
                        </Link>
                    </div>

                    {/* Title */}
                    <h1 className="title blink-soft">My Awesome Website</h1>

                    {/* Mobile menu button */}
                    <button
                        className="mobile-menu-button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
                        <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
                        <span className={`bar ${isMenuOpen ? 'open' : ''}`}></span>
                    </button>

                    {/* Navigation */}
                    <nav className={`desktop-nav ${isMenuOpen ? 'mobile-visible' : ''}`}>
                        <ul className="nav-list">
                            <li className="nav-item">
                                <Link to="/u/home" className="nav-link home-button">
                                    Trang Chủ
                                </Link>
                            </li>
                            <li className="nav-item">
                                <button
                                    className="user-info-button"
                                    onClick={() => setShowUserInfo(true)}
                                >
                                    <span className="user-icon">👤</span>
                                    <span className="user-text">Thông Tin</span>
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Modal Thông Tin User */}
            {showUserInfo && (
                <div className="modal-overlay" onClick={() => setShowUserInfo(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>Thông Tin Người Dùng</h2>
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Role:</strong> {user.role}</p>

                        <div className="modal-actions">
                            <button className="logout-btn" onClick={handleLogout}>Đăng xuất</button>
                            <button className="close-btn" onClick={() => setShowUserInfo(false)}>Đóng</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
