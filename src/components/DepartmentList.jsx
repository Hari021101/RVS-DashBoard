import React from 'react';
import { Card, Row, Col, Badge } from 'react-bootstrap';
import { FaLaptopCode, FaUserTie, FaBullhorn, FaMoneyBillWave, FaEllipsisH, FaUsers } from 'react-icons/fa';

const DEPT_CONFIG = {
    'Developer': { icon: <FaLaptopCode size={24} className="text-primary" />, bg: 'bg-primary' },
    'Human Resource': { icon: <FaUserTie size={24} className="text-success" />, bg: 'bg-success' },
    'Marketing': { icon: <FaBullhorn size={24} className="text-warning" />, bg: 'bg-warning' },
    'Finance': { icon: <FaMoneyBillWave size={24} className="text-danger" />, bg: 'bg-danger' },
    'Management': { icon: <FaUserTie size={24} className="text-info" />, bg: 'bg-info' },
    'default': { icon: <FaUsers size={24} className="text-secondary" />, bg: 'bg-secondary' }
};

const DepartmentList = ({ employees = [], departments = [], onDepartmentClick }) => {
    return (
        <div className="p-4 p-md-5">
            <h4 className="fw-bold text-dark mb-4">Department Management</h4>
            <Row className="g-4">
                {departments.map(deptName => {
                    const deptEmployees = employees.filter(e => e.department === deptName);
                    const config = DEPT_CONFIG[deptName] || DEPT_CONFIG.default;
                    
                    return (
                        <Col md={6} lg={4} key={deptName}>
                            <Card 
                                className="border-0 shadow-sm h-100 rounded-4 overflow-hidden" 
                                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                                onClick={() => onDepartmentClick && onDepartmentClick(deptName)}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <Card.Body className="p-4">
                                    <div className="d-flex justify-content-between align-items-start mb-4">
                                        <div className={`p-3 rounded-3 bg-opacity-10 ${config.bg}-subtle`}>
                                            {config.icon}
                                        </div>
                                        <button className="btn btn-light btn-sm rounded-circle">
                                            <FaEllipsisH className="text-secondary" />
                                        </button>
                                    </div>
                                    <h5 className="fw-bold text-dark mb-1">{deptName}</h5>
                                    
                                    <div className="mt-3 mb-4">
                                        <label className="text-secondary small fw-bold text-uppercase mb-2" style={{ fontSize: '0.65rem' }}>
                                            Team Members
                                        </label>
                                        <div className="dept-member-list" style={{ maxHeight: '100px', overflowY: 'auto' }}>
                                            {deptEmployees.length > 0 ? (
                                                deptEmployees.map(emp => (
                                                    <div key={emp.id} className="d-flex align-items-center gap-2 mb-2">
                                                        <div className="rounded-circle bg-light" style={{ width: '20px', height: '20px' }}></div>
                                                        <span className="text-dark" style={{ fontSize: '0.85rem' }}>{emp.name}</span>
                                                    </div>
                                                ))
                                            ) : (
                                                <span className="text-muted small italic">No members found</span>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <div className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto">
                                        <div className="d-flex align-items-center">
                                            <div className="d-flex">
                                                {deptEmployees.slice(0, 3).map((emp, i) => (
                                                    <div key={emp.id} className="rounded-circle border border-2 border-white bg-secondary" 
                                                         style={{ width: '24px', height: '24px', marginLeft: i > 0 ? '-8px' : 0 }}></div>
                                                ))}
                                            </div>
                                            {deptEmployees.length > 3 && (
                                                <span className="ms-2 small text-secondary">+{deptEmployees.length - 3}</span>
                                            )}
                                        </div>
                                        <Badge bg="light" text="dark" className="border">
                                            {deptEmployees.length} Members
                                        </Badge>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    );
                })}
            </Row>
        </div>
    );
};

export default DepartmentList;
