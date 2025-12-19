import React from 'react';
import { FaBell, FaSearch, FaUserCircle } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="app-header">
            <h5 className="m-0 fw-bold text-dark">Employee Overview</h5>
            
            <div className="d-flex align-items-center gap-4">
                <div className="text-secondary" style={{ cursor: 'pointer' }}>
                    <FaSearch size={18} />
                </div>
                <div className="text-secondary position-relative" style={{ cursor: 'pointer' }}>
                    <FaBell size={18} />
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light p-1" style={{ width: '8px', height: '8px' }}>
                        <span className="visually-hidden">unread messages</span>
                    </span>
                </div>
                <div className="d-flex align-items-center gap-3 ps-3 border-start">
                    <div className="d-none d-md-block text-end">
                        <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>Admin User</div>
                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>HR Manager</div>
                    </div>
                    <div className="bg-light rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        <FaUserCircle size={24} className="text-primary" />
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Header;
