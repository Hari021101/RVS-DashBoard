
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Card } from 'react-bootstrap';

const DepartmentChart = ({ data, darkMode }) => {
    // Process data to get counts per department
    const processedData = data || [];
    
    // Colors for the pie slices
    const COLORS = ['#4f46e5', '#16a34a', '#ea580c', '#db2777', '#8b5cf6'];

    return (
        <Card className={`border-0 shadow-sm rounded-4 h-100 ${darkMode ? 'bg-dark text-white border-secondary' : ''}`}>
             <Card.Body className="p-4">
                <h5 className="fw-bold mb-4">Department Distribution</h5>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={processedData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {processedData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip 
                                contentStyle={{ 
                                    backgroundColor: darkMode ? '#1e293b' : '#fff',
                                    border: 'none',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                                itemStyle={{ color: darkMode ? '#f1f5f9' : '#1e293b' }}
                            />
                            <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </Card.Body>
        </Card>
    );
};

export default DepartmentChart;
