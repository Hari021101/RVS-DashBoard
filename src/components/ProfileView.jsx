import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Form, Button, Nav, Spinner } from 'react-bootstrap';
import { FaCamera, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe, FaShieldAlt } from 'react-icons/fa';
import UserService from '../services/userService';
import { toast } from 'react-toastify';

const ProfileView = ({ onProfileUpdate }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [profileData, setProfileData] = useState({
        name: '',
        jobTitle: '',
        email: '',
        phone: ''
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await UserService.getProfile();
                setProfileData(response.data);
            } catch (error) {
                console.error("Error fetching profile:", error);
                toast.error("Failed to load profile data.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await UserService.updateProfile(profileData);
            toast.success("Profile updated successfully!");
            if (onProfileUpdate) {
                onProfileUpdate();
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            toast.error("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    return (
        <div className="profile-view pb-5">
            {/* Header Banner */}
            <div className="profile-banner bg-primary position-relative" style={{ height: '200px', borderRadius: '0 0 20px 20px', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>
            </div>

            <div className="container px-4" style={{ marginTop: '-60px' }}>
                <Row>
                    {/* Sidebar Profile Card */}
                    <Col lg={4} className="mb-4">
                        <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                            <Card.Body className="text-center p-4">
                                <div className="position-relative d-inline-block mb-3">
                                    <div className="profile-large-avatar d-inline-flex mb-3">
                                        <div className="d-flex align-items-center justify-content-center w-100 h-100">
                                            <span className="display-4 fw-bold">
                                                {profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="position-absolute bottom-0 end-0 bg-white rounded-circle p-1 shadow-sm" style={{ cursor: 'pointer' }}>
                                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                                            <FaCamera size={14} />
                                        </div>
                                    </div>
                                </div>
                                <h4 className="fw-bold text-dark mb-1">{profileData.name || 'User'}</h4>
                                <p className="text-muted mb-3">{profileData.jobTitle || 'Role'}</p>
                                
                                <div className="d-flex justify-content-center gap-2 mb-4">
                                    <Button variant="outline-primary" size="sm" className="rounded-pill px-4">Message</Button>
                                    <Button variant="primary" size="sm" className="rounded-pill px-4">Edit Profile</Button>
                                </div>

                                <div className="text-start border-top pt-4">
                                    <div className="d-flex align-items-center gap-3 mb-3 text-secondary">
                                        <FaEnvelope className="text-primary opacity-75" />
                                        <span className="text-sm">{profileData.email || 'N/A'}</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-3 mb-3 text-secondary">
                                        <FaPhone className="text-primary opacity-75" />
                                        <span className="text-sm">{profileData.phone || 'N/A'}</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-3 text-secondary">
                                        <FaMapMarkerAlt className="text-primary opacity-75" />
                                        <span className="text-sm">New York, USA</span>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Main Content */}
                    <Col lg={8}>
                        <Card className="border-0 shadow-sm rounded-4 h-100">
                            <Card.Header className="bg-white border-bottom-0 p-0">
                                <Nav variant="tabs" className="px-4 pt-4 border-bottom" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                                    <Nav.Item>
                                        <Nav.Link eventKey="overview" className="border-0 px-4 pb-3 fw-bold bg-transparent text-dark border-bottom border-3 border-transparent active-border-primary" style={{ borderBottomColor: activeTab === 'overview' ? '#4f46e5' : 'transparent' }}>Overview</Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="settings" className="border-0 px-4 pb-3 fw-bold bg-transparent text-dark border-bottom border-3 border-transparent" style={{ borderBottomColor: activeTab === 'settings' ? '#4f46e5' : 'transparent' }}>Settings</Nav.Link>
                                    </Nav.Item>
                                </Nav>
                            </Card.Header>
                            <Card.Body className="p-4">
                                {activeTab === 'overview' ? (
                                    <Form>
                                        <h6 className="fw-bold text-dark mb-4">Profile Details</h6>
                                        <Row className="g-4 mb-4">
                                            <Col md={6}>
                                                <Form.Group>
                                                    <Form.Label className="text-muted small fw-bold">Full Name</Form.Label>
                                                    <Form.Control 
                                                        name="name"
                                                        value={profileData.name}
                                                        onChange={handleChange}
                                                        className="bg-light border-0 py-2" 
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group>
                                                    <Form.Label className="text-muted small fw-bold">Job Title</Form.Label>
                                                    <Form.Control 
                                                        name="jobTitle"
                                                        value={profileData.jobTitle}
                                                        onChange={handleChange}
                                                        className="bg-light border-0 py-2" 
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group>
                                                    <Form.Label className="text-muted small fw-bold">Email Address</Form.Label>
                                                    <Form.Control 
                                                        name="email"
                                                        value={profileData.email}
                                                        onChange={handleChange}
                                                        className="bg-light border-0 py-2" 
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group>
                                                    <Form.Label className="text-muted small fw-bold">Phone Number</Form.Label>
                                                    <Form.Control 
                                                        name="phone"
                                                        value={profileData.phone}
                                                        onChange={handleChange}
                                                        className="bg-light border-0 py-2" 
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>
                                        <div className="d-flex justify-content-end">
                                            <Button 
                                                variant="primary" 
                                                className="px-4 py-2 rounded-3 shadow-sm" 
                                                style={{ backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
                                                onClick={handleSave}
                                                disabled={saving}
                                            >
                                                {saving ? 'Saving...' : 'Save Changes'}
                                            </Button>
                                        </div>
                                    </Form>
                                ) : (
                                    <div>
                                        <h6 className="fw-bold text-dark mb-4">Account Security</h6>
                                        <div className="d-flex align-items-center justify-content-between p-3 bg-light rounded-3 mb-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="bg-white p-2 rounded-circle shadow-sm text-primary"><FaShieldAlt /></div>
                                                <div>
                                                    <p className="mb-0 fw-bold text-dark text-sm">Two-Factor Authentication</p>
                                                    <p className="mb-0 text-muted extra-small">Add an extra layer of security</p>
                                                </div>
                                            </div>
                                            <Form.Check type="switch" id="2fa-switch" defaultChecked />
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between p-3 bg-light rounded-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="bg-white p-2 rounded-circle shadow-sm text-primary"><FaGlobe /></div>
                                                <div>
                                                    <p className="mb-0 fw-bold text-dark text-sm">Active Sessions</p>
                                                    <p className="mb-0 text-muted extra-small">Manage your logged-in devices</p>
                                                </div>
                                            </div>
                                            <Button variant="link" className="text-decoration-none text-primary fw-bold text-sm">Manage</Button>
                                        </div>
                                    </div>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default ProfileView;
