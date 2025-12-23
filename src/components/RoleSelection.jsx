import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaUserShield, FaUser, FaLeaf } from 'react-icons/fa';

const RoleSelection = ({ onRoleSelect }) => {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <Container>
                <div className="text-center mb-5">
                    <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
                        <FaLeaf size={40} className="text-warning" />
                        <h1 className="text-white fw-bold mb-0" style={{ fontSize: '2.5rem' }}>
                            RVS Dashboard
                        </h1>
                    </div>
                    <p className="text-white opacity-75" style={{ fontSize: '1.1rem' }}>
                        Select your portal to continue
                    </p>
                </div>

                <Row className="justify-content-center g-4">
                    {/* Admin Portal Card */}
                    <Col md={5} lg={4}>
                        <Card 
                            className="border-0 shadow-lg h-100"
                            style={{
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                borderRadius: '20px',
                                overflow: 'hidden'
                            }}
                            onClick={() => onRoleSelect('admin')}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                            }}
                        >
                            <div style={{
                                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                                padding: '3rem 2rem',
                                textAlign: 'center'
                            }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '20px',
                                    background: 'rgba(255,255,255,0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1.5rem'
                                }}>
                                    <FaUserShield size={40} className="text-white" />
                                </div>
                                <h3 className="text-white fw-bold mb-2">Admin Portal</h3>
                                <p className="text-white opacity-75 mb-0">
                                    Full system access and management
                                </p>
                            </div>
                            <Card.Body className="p-4">
                                <ul className="list-unstyled mb-0">
                                    <li className="mb-2">✓ Manage employees</li>
                                    <li className="mb-2">✓ View analytics</li>
                                    <li className="mb-2">✓ System settings</li>
                                    <li className="mb-0">✓ Full permissions</li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* User Portal Card */}
                    <Col md={5} lg={4}>
                        <Card 
                            className="border-0 shadow-lg h-100"
                            style={{
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                borderRadius: '20px',
                                overflow: 'hidden'
                            }}
                            onClick={() => onRoleSelect('user')}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                            }}
                        >
                            <div style={{
                                background: 'linear-gradient(135deg, #16a34a 0%, #059669 100%)',
                                padding: '3rem 2rem',
                                textAlign: 'center'
                            }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '20px',
                                    background: 'rgba(255,255,255,0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1.5rem'
                                }}>
                                    <FaUser size={40} className="text-white" />
                                </div>
                                <h3 className="text-white fw-bold mb-2">User Portal</h3>
                                <p className="text-white opacity-75 mb-0">
                                    Employee self-service access
                                </p>
                            </div>
                            <Card.Body className="p-4">
                                <ul className="list-unstyled mb-0">
                                    <li className="mb-2">✓ View profile</li>
                                    <li className="mb-2">✓ Update information</li>
                                    <li className="mb-2">✓ View team directory</li>
                                    <li className="mb-0">✓ Limited access</li>
                                </ul>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default RoleSelection;
