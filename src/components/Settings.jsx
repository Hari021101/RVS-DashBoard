import React, { useState } from 'react';
import { Card, Row, Col, Form, Button } from 'react-bootstrap';
import { FaUserCog, FaBell, FaMoon, FaGlobe, FaShieldAlt } from 'react-icons/fa';

const Settings = ({ darkMode, toggleTheme }) => {
  const [notifications, setNotifications] = useState(true);
  // local darkMode state removed in favor of prop
  const [emailUpdates, setEmailUpdates] = useState(true);

  return (
    <div className="p-4 p-md-5 fade-in">
        <h4 className={`fw-bold mb-4 ${darkMode ? 'text-white' : 'text-dark'}`}>System Settings</h4>
        
        <Row className="g-4">
            {/* General Preferences */}
            <Col md={6}>
                <Card className={`border-0 shadow-sm rounded-4 h-100 ${darkMode ? 'bg-dark text-white border-secondary' : ''}`}>
                    <Card.Body className="p-4">
                        <div className="d-flex align-items-center gap-3 mb-4">
                            <div className="p-3 bg-primary bg-opacity-10 rounded-circle text-primary">
                                <FaUserCog size={20} />
                            </div>
                            <h5 className="fw-bold m-0">General Preferences</h5>
                        </div>
                        
                        <div className={`d-flex justify-content-between align-items-center py-3 border-bottom ${darkMode ? 'border-secondary' : ''}`}>
                            <div>
                                <div className="fw-semibold">Email Notifications</div>
                                <div className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>Receive daily summaries</div>
                            </div>
                            <Form.Check 
                                type="switch" 
                                id="email-switch"
                                checked={emailUpdates}
                                onChange={() => setEmailUpdates(!emailUpdates)}
                            />
                        </div>

                        <div className={`d-flex justify-content-between align-items-center py-3 border-bottom ${darkMode ? 'border-secondary' : ''}`}>
                            <div>
                                <div className="fw-semibold">Desktop Alerts</div>
                                <div className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>Show popup notifications</div>
                            </div>
                            <Form.Check 
                                type="switch" 
                                id="notif-switch" 
                                checked={notifications}
                                onChange={() => setNotifications(!notifications)}
                            />
                        </div>

                        <div className="d-flex justify-content-between align-items-center py-3">
                            <div>
                                <div className="fw-semibold">Language</div>
                                <div className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>System language preference</div>
                            </div>
                            <select className="form-select form-select-sm w-auto border-0 bg-light fw-bold text-secondary">
                                <option>English (US)</option>
                                <option>Spanish</option>
                                <option>French</option>
                            </select>
                        </div>
                    </Card.Body>
                </Card>
            </Col>

            {/* Appearance & Security */}
            <Col md={6}>
                <Card className={`border-0 shadow-sm rounded-4 h-100 ${darkMode ? 'bg-dark text-white border-secondary' : ''}`}>
                    <Card.Body className="p-4">
                        <div className="d-flex align-items-center gap-3 mb-4">
                             <div className="p-3 bg-warning bg-opacity-10 rounded-circle text-warning">
                                <FaShieldAlt size={20} />
                            </div>
                            <h5 className="fw-bold m-0">Security & Appearance</h5>
                        </div>

                        <div className={`d-flex justify-content-between align-items-center py-3 border-bottom ${darkMode ? 'border-secondary' : ''}`}>
                            <div>
                                <div className="fw-semibold">Dark Mode</div>
                                <div className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>Switch to dark theme</div>
                            </div>
                            <Form.Check 
                                type="switch" 
                                id="dark-mode-switch"
                                checked={darkMode}
                                onChange={toggleTheme}
                            />
                        </div>

                         <div className="py-3">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <div>
                                    <div className="fw-semibold">Change Password</div>
                                    <div className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>Last changed 3 months ago</div>
                                </div>
                                <Button variant="outline-secondary" size="sm" className="rounded-3">Update</Button>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Col>

            {/* Application Info */}
             <Col md={12}>
                <Card className={`border-0 shadow-sm rounded-4 ${darkMode ? 'bg-dark text-white border-secondary' : ''}`}>
                    <Card.Body className="p-4 d-flex justify-content-between align-items-center">
                        <div>
                            <h6 className="fw-bold m-0">Application Version</h6>
                            <span className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>v1.0.2 (Stable Release)</span>
                        </div>
                         <div>
                            <h6 className="fw-bold m-0">Support</h6>
                            <span className={`small ${darkMode ? 'text-light' : 'text-secondary'}`}>Contact IT Helpdesk</span>
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    </div>
  );
};

export default Settings;
