import React, { useState } from 'react';
import { FaBell, FaSearch, FaUserCircle, FaInfoCircle, FaFileAlt } from 'react-icons/fa';
import { Form, InputGroup, OverlayTrigger, Popover } from 'react-bootstrap';

const Header = ({ searchTerm, setSearchTerm, onProfileClick, userProfile }) => {
    const [showSearch, setShowSearch] = useState(false);

    const notifications = [
        { id: 1, text: "Sandhiya requested 2 days leave", time: "10 min ago", unread: true, type: 'hr' },
        { id: 2, text: "New policy document uploaded", time: "1 hour ago", unread: true, type: 'system' },
        { id: 3, text: "Project deadline updated", time: "3 hours ago", unread: false, type: 'system' },
    ];

    const unreadCount = notifications.filter(n => n.unread).length;

    const popover = (
        <Popover id="notification-popover" className="shadow border-0">
            <Popover.Header as="h3" className="bg-white border-bottom fw-bold text-primary">
                Notifications
            </Popover.Header>
            <Popover.Body className="p-0">
                <div className="list-group list-group-flush" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {notifications.map(note => (
                        <div key={note.id} className={`list-group-item list-group-item-action border-0 py-3 ${note.unread ? 'bg-light' : ''}`}>
                            <div className="d-flex w-100 justify-content-between align-items-center mb-1">
                                <small className={`fw-bold d-flex align-items-center gap-2 ${note.unread ? 'text-dark' : 'text-muted'}`}>
                                    {note.type === 'hr' ? <FaUserCircle size={12} className="text-info" /> : <FaInfoCircle size={12} className="text-warning" />}
                                    {note.type === 'hr' ? 'HR Update' : 'System'}
                                    {note.unread && <span className="badge bg-primary rounded-circle p-1 ms-1" style={{width: '6px', height: '6px', display: 'inline-block'}}></span>}
                                </small>
                                <small className="text-muted" style={{ fontSize: '0.7rem' }}>{note.time}</small>
                            </div>
                            <p className="mb-0 text-secondary small ps-0">{note.text}</p>
                        </div>
                    ))}
                </div>
                <div className="p-2 text-center border-top">
                    <small className="text-primary fw-bold" style={{ cursor: 'pointer' }}>Mark all as read</small>
                </div>
            </Popover.Body>
        </Popover>
    );

    return (
        <header className="app-header">
            <h5 className="m-0 fw-bold text-dark d-none d-md-block">Employee Overview</h5>
            <div className={`d-md-none ${showSearch ? 'd-none' : 'd-block'}`}>
                <h5 className="m-0 fw-bold text-dark">Dashboard</h5>
            </div>
            
            <div className="d-flex align-items-center gap-3 ms-auto">
                {/* Search Bar */}
                <div className={`transition-all ${showSearch ? 'w-100 position-absolute start-0 px-3 z-3 bg-white h-100 d-flex align-items-center' : ''}`} style={{ width: showSearch ? '100%' : 'auto' }}>
                    <InputGroup className={`search-container ${showSearch ? 'd-flex w-100' : 'd-none d-md-flex'}`}>
                        <InputGroup.Text className="search-icon-wrapper">
                            <FaSearch className="search-icon" size={14} />
                        </InputGroup.Text>
                        <Form.Control 
                            placeholder="Type to search..."
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onBlur={() => setShowSearch(false)}
                            autoFocus={showSearch}
                        />
                    </InputGroup>
                </div>

                {/* Mobile Search Trigger */}
                <div className="d-md-none text-secondary" style={{ cursor: 'pointer' }} onClick={() => setShowSearch(true)}>
                    <FaSearch size={18} />
                </div>

                {/* Notifications */}
                <OverlayTrigger trigger="click" placement="bottom" overlay={popover} rootClose>
                    <div className="text-secondary position-relative me-3" style={{ cursor: 'pointer' }}>
                        <FaBell size={18} />
                        {unreadCount > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light p-1" style={{ width: '8px', height: '8px' }}>
                                <span className="visually-hidden">unread messages</span>
                            </span>
                        )}
                    </div>
                </OverlayTrigger>

                <div 
                    className="d-flex align-items-center gap-3 ps-3 border-start user-profile-section" 
                    onClick={onProfileClick}
                    style={{ cursor: 'pointer' }}
                >
                    <div className="d-none d-lg-block text-end">
                        <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
                            {userProfile?.name || 'Admin User'}
                        </div>
                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                            {userProfile?.jobTitle || 'HR Manager'}
                        </div>
                    </div>
                    <div className="avatar-icon-box">
                        <FaUserCircle size={22} />
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Header;
