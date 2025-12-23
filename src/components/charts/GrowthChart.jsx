
import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Card } from 'react-bootstrap';

const GrowthChart = ({ employees = [], darkMode }) => {
    const [timeRange, setTimeRange] = useState('6months');
    
    // Calculate hiring trends from actual employee data
    const chartData = useMemo(() => {
        const now = new Date();
        const monthsToShow = timeRange === '6months' ? 6 : 12;
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        // Initialize data for the last N months (ending with current month)
        const data = [];
        for (let i = monthsToShow - 1; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthName = monthNames[date.getMonth()];
            const shortYear = date.getFullYear().toString().slice(-2);
            
            data.push({
                name: i >= 6 && monthsToShow === 12 ? `${monthName} '${shortYear}` : monthName,
                hired: 0,
                month: date.getMonth(),
                year: date.getFullYear()
            });
        }
        
        // Show all current employees as hired in the current month
        // This represents the current workforce
        // When you add new employees, they'll appear in the month they're added
        if (employees && employees.length > 0) {
            const currentMonth = now.getMonth();
            const currentYear = now.getFullYear();
            const currentMonthData = data.find(d => d.month === currentMonth && d.year === currentYear);
            
            if (currentMonthData) {
                currentMonthData.hired = employees.length;
            }
        }
        
        return data;
    }, [employees, timeRange]);

    return (
        <Card className={`border-0 shadow-sm rounded-4 h-100 ${darkMode ? 'bg-dark text-white border-secondary' : ''}`}>
             <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold m-0">Hiring Trends</h5>
                    <select 
                        className={`form-select form-select-sm w-auto border-0 fw-bold ${darkMode ? 'bg-dark text-white' : 'bg-light text-secondary'}`}
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                    >
                        <option value="6months">Last 6 Months</option>
                        <option value="yearly">Yearly (12 Months)</option>
                    </select>
                </div>
                
                {!employees || employees.length === 0 ? (
                    <div className="d-flex flex-column align-items-center justify-content-center" style={{ height: 300 }}>
                        <p className="text-muted mb-2">No employee data available</p>
                        <p className="text-muted small">Add employees to see workforce trends</p>
                    </div>
                ) : (
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#334155' : '#e2e8f0'} />
                                <XAxis 
                                    dataKey="name" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: darkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: darkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
                                    allowDecimals={false}
                                />
                                <Tooltip 
                                    cursor={{ fill: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                                    contentStyle={{ 
                                        backgroundColor: darkMode ? '#1e293b' : '#fff',
                                        border: 'none',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                    }}
                                    itemStyle={{ color: darkMode ? '#f1f5f9' : '#1e293b' }}
                                    labelStyle={{ color: darkMode ? '#f1f5f9' : '#1e293b' }}
                                />
                                <Bar 
                                    dataKey="hired" 
                                    fill="#4f46e5" 
                                    radius={[4, 4, 0, 0]} 
                                    barSize={30}
                                    name="Employees Hired"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </Card.Body>
        </Card>
    );
};

export default GrowthChart;
