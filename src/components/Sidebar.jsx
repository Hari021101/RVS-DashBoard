import React from 'react';
import { FaLayerGroup, FaUsers, FaCog, FaChartBar, FaSignOutAlt, FaLeaf, FaBars } from 'react-icons/fa';

const Sidebar = ({ isOpen, toggleSidebar, activeTab, onTabChange, departments = [], deptCounts = {} }) => {
    const menuItems = [
        { id: 'employees', icon: <FaUsers />, label: 'Employees' },
        { id: 'dashboard', icon: <FaChartBar />, label: 'Dashboard' },
        { id: 'departments', icon: <FaLayerGroup />, label: 'Departments' },
        { id: 'settings', icon: <FaCog />, label: 'Settings' }
    ];

    return (
        <div className={`sidebar-panel ${!isOpen ? 'collapsed' : ''}`}>
            <div className="sidebar-content">
                <div className="brand-logo" style={{ 
                    justifyContent: isOpen ? 'space-between' : 'center',
                    paddingLeft: isOpen ? '0' : '0',
                    height: '40px',
                    width: '100%'
                }}>
                    {isOpen && (
                        <div className="d-flex align-items-center gap-2" style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
                            <div className="menu-icon" style={{ minWidth: 'auto', margin: 0 }}>
                                <FaLeaf className="text-warning" />
                            </div>
                            <span className="fw-bold" style={{ fontSize: '1.25rem' }}>RVS Dashboard</span>
                        </div>
                    )}
                    
                    <button 
                        onClick={toggleSidebar}
                        className="btn btn-link text-white p-0 border-0 d-flex align-items-center justify-content-center"
                        style={{ width: '32px', height: '32px', opacity: 0.9, minWidth: '32px' }}
                        title={isOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                    >
                        <FaBars size={20} />
                    </button>
                </div>
                
                <div className="nav-menu mt-4" style={{ width: '100%' }}>
                    {menuItems.map((item) => (
                        <div 
                            key={item.id}
                            className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => onTabChange(item.id)}
                            title={!isOpen ? item.label : ''}
                        >
                            <div className="menu-icon">{item.icon}</div>
                            <span style={{ 
                                opacity: isOpen ? 1 : 0, 
                                display: isOpen ? 'block' : 'none',
                                transition: 'opacity 0.2s'
                            }}>
                                {item.label}
                            </span>
                        </div>
                    ))}


                </div>

                <div style={{ marginTop: 'auto', paddingTop: '2rem', width: '100%' }}>
                    <div className="menu-item" onClick={() => onTabChange('logout')}>
                        <div className="menu-icon"><FaSignOutAlt /></div>
                        <span style={{ opacity: isOpen ? 1 : 0, display: isOpen ? 'block' : 'none' }}>Logout</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
