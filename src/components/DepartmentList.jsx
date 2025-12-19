import React from 'react';
import { Card, Row, Col, Badge } from 'react-bootstrap';
import { FaLaptopCode, FaUserTie, FaBullhorn, FaMoneyBillWave, FaEllipsisH } from 'react-icons/fa';

const departments = [
    { id: 1, name: 'Engineering', head: 'Alex Morgan', members: 12, icon: <FaLaptopCode size={24} className="text-primary" />, bg: 'bg-primary' },
    { id: 2, name: 'Human Resources', head: 'Sarah Connor', members: 4, icon: <FaUserTie size={24} className="text-success" />, bg: 'bg-success' },
    { id: 3, name: 'Marketing', head: 'Mike Ross', members: 8, icon: <FaBullhorn size={24} className="text-warning" />, bg: 'bg-warning' },
    { id: 4, name: 'Finance', head: 'Jessica Pearson', members: 5, icon: <FaMoneyBillWave size={24} className="text-danger" />, bg: 'bg-danger' },
];

const DepartmentList = () => {
    return (
        <div className="p-4 p-md-5">
            <h4 className="fw-bold text-dark mb-4">Departments</h4>
            <Row className="g-4">
                {departments.map(dept => (
                    <Col md={6} lg={4} key={dept.id}>
                        <Card className="border-0 shadow-sm h-100 rounded-4">
                            <Card.Body className="p-4">
                                <div className="d-flex justify-content-between align-items-start mb-4">
                                    <div className={`p-3 rounded-3 bg-opacity-10 ${dept.bg.replace('bg-', 'bg-')}-subtle`}>
                                        {dept.icon}
                                    </div>
                                    <button className="btn btn-light btn-sm rounded-circle">
                                        <FaEllipsisH className="text-secondary" />
                                    </button>
                                </div>
                                <h5 className="fw-bold text-dark mb-1">{dept.name}</h5>
                                <p className="text-secondary small mb-3">Head: {dept.head}</p>
                                
                                <div className="d-flex align-items-center justify-content-between pt-3 border-top">
                                    <div className="d-flex align-items-center">
                                        <div className="d-flex">
                                            {[...Array(3)].map((_, i) => (
                                                <div key={i} className="rounded-circle border border-2 border-white bg-secondary" 
                                                     style={{ width: '24px', height: '24px', marginLeft: i > 0 ? '-8px' : 0 }}></div>
                                            ))}
                                        </div>
                                        <span className="ms-2 small text-secondary">+{dept.members - 3}</span>
                                    </div>
                                    <Badge bg="light" text="dark" className="border">
                                        {dept.members} Members
                                    </Badge>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default DepartmentList;
