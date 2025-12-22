import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { 
    Chart as ChartJS, 
    ArcElement, 
    Tooltip, 
    Legend, 
    CategoryScale, 
    LinearScale, 
    BarElement, 
    Title 
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
    ArcElement, 
    Tooltip, 
    Legend, 
    CategoryScale, 
    LinearScale, 
    BarElement, 
    Title
);

const DashboardView = ({ employees, departments }) => {
    // Data for Department Distribution
    const deptCounts = departments.reduce((acc, dept) => {
        acc[dept] = employees.filter(e => e.department === dept).length;
        return acc;
    }, {});

    const doughnutData = {
        labels: Object.keys(deptCounts),
        datasets: [{
            data: Object.values(deptCounts),
            backgroundColor: [
                '#4f46e5', // Developer
                '#10b981', // Human Resource
                '#f59e0b', // Finance
                '#ec4899', // Marketing
                '#06b6d4', // Management
            ],
            borderWidth: 0,
            hoverOffset: 10
        }]
    };

    // Data for Active vs Inactive
    const activeCount = employees.filter(e => e.isActive).length;
    const inactiveCount = employees.length - activeCount;

    const barData = {
        labels: ['Active', 'Inactive'],
        datasets: [{
            label: 'Employee Status',
            data: [activeCount, inactiveCount],
            backgroundColor: ['#10b981', '#f87171'],
            borderRadius: 8,
            barThickness: 40
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: { size: 12 }
                }
            }
        }
    };

    return (
        <div className="p-4 p-md-5">
            <h4 className="fw-bold text-dark mb-4">Workforce Analytics</h4>
            
            <Row className="g-4">
                {/* Department Distribution */}
                <Col lg={6}>
                    <Card className="border-0 shadow-sm rounded-4 h-100">
                        <Card.Body className="p-4">
                            <h6 className="fw-bold mb-4">Department Distribution</h6>
                            <div style={{ height: '300px', position: 'relative' }}>
                                <Doughnut data={doughnutData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Status Overview */}
                <Col lg={6}>
                    <Card className="border-0 shadow-sm rounded-4 h-100">
                        <Card.Body className="p-4">
                            <h6 className="fw-bold mb-4">Status Overview</h6>
                            <div style={{ height: '300px' }}>
                                <Bar 
                                    data={barData} 
                                    options={{
                                        ...chartOptions,
                                        scales: {
                                            y: { beginAtZero: true, grid: { display: false } },
                                            x: { grid: { display: false } }
                                        }
                                    }} 
                                />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Quick Insights */}
                <Col md={12}>
                    <Card className="border-0 shadow-sm rounded-4 bg-light">
                        <Card.Body className="p-4">
                            <h6 className="fw-bold mb-3 text-primary">HR Insights</h6>
                            <Row className="g-4">
                                <Col md={4}>
                                    <div className="bg-white p-3 rounded-3 border">
                                        <small className="text-secondary d-block mb-1">Retention Rate</small>
                                        <h5 className="mb-0 fw-bold">{employees.length > 0 ? ((activeCount / employees.length) * 100).toFixed(1) : 0}%</h5>
                                    </div>
                                </Col>
                                <Col md={4}>
                                    <div className="bg-white p-3 rounded-3 border">
                                        <small className="text-secondary d-block mb-1">Growth Forecast</small>
                                        <h5 className="mb-0 fw-bold">+12% <small className="text-muted fw-normal" style={{ fontSize: '0.7rem' }}>Next Quarter</small></h5>
                                    </div>
                                </Col>
                                <Col md={4}>
                                    <div className="bg-white p-3 rounded-3 border">
                                        <small className="text-secondary d-block mb-1">Top Dept</small>
                                        <h5 className="mb-0 fw-bold">{Object.entries(deptCounts).sort((a,b) => b[1]-a[1])[0]?.[0] || 'N/A'}</h5>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardView;
