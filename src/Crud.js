import React, { useState, useEffect } from "react";
import axios from "axios";
import { Row, Col, Button, Form, InputGroup } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaPlus, FaUsers, FaUserCheck, FaUserTimes, FaSearch } from "react-icons/fa";

import EmployeeService from "./services/employeeService";
import EmployeeTable from "./components/EmployeeTable";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Login from "./components/Login";
import EmployeeForm from "./components/EmployeeForm";
import DepartmentList from "./components/DepartmentList";
import Settings from "./components/Settings";
import StatsCard from "./components/StatsCard";
import "./Crud.css";

const Crud = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [modalType, setModalType] = useState("add"); 
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [view, setView] = useState('employees'); 
  const [searchTerm, setSearchTerm] = useState('');

  // Derived stats
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.isActive).length;
  const inactiveEmployees = totalEmployees - activeEmployees;

  // Filtered Data
  const filteredEmployees = employees.filter(employee => 
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.age.toString().includes(searchTerm)
  );

  useEffect(() => {
    if (isAuthenticated) {
        fetchEmployees();
    }
  }, [isAuthenticated]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const result = await EmployeeService.getAllEmployees();
      setEmployees(result.data);
    } catch (error) {
      toast.error("Failed to fetch data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
      setIsAuthenticated(true);
      toast.success("Welcome back!", { position: "top-center" });
  };

  const handleLogout = () => {
      setIsAuthenticated(false);
      setView('employees'); 
  };

  const handleAddOpen = () => {
    setModalType("add");
    setCurrentEmployee(null);
    setView('add-employee');
  };

  const handleEditOpen = async (id) => {
    try {
      const result = await EmployeeService.getEmployeeById(id);
      setCurrentEmployee({ ...result.data, id }); 
      setModalType("edit");
      setView('edit-employee');
    } catch (error) {
      toast.error("Failed to fetch employee details");
    }
  };

  const handleSave = async (formData) => {
    try {
      if (modalType === "add") {
        await EmployeeService.createEmployee(formData);
        toast.success("Employee added successfully!");
      } else {
        await EmployeeService.updateEmployee(currentEmployee.id, { 
            id: currentEmployee.id, 
            ...formData 
        });
        toast.success("Employee updated successfully!");
      }
      setView('employees');
      fetchEmployees();
    } catch (error) {
      if (error.message === 'Network Error') {
        toast.error("Connection Refused: Is the backend server running on port 7071?");
      } else {
        toast.error("Operation failed: " + error.message);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure? This action cannot be undone.")) {
      try {
        await EmployeeService.deleteEmployee(id);
        toast.success("Employee retired successfully.");
        fetchEmployees();
      } catch (error) {
        toast.error("Failed to delete record.");
      }
    }
  };

  const renderContent = () => {
      switch (view) {
          case 'dashboard':
              return (
                <div className="p-4 p-md-5">
                    <h4 className="fw-bold text-dark mb-4">Dashboard Overview</h4>
                    <Row className="mb-4 g-4">
                        <Col md={4}>
                        <StatsCard 
                            title="Total Workforce" 
                            value={totalEmployees} 
                            icon={<FaUsers />} 
                            bgClass="bg-purple"
                        />
                        </Col>
                        <Col md={4}>
                        <StatsCard 
                            title="Active Employees" 
                            value={activeEmployees} 
                            icon={<FaUserCheck />} 
                            bgClass="bg-green"
                        />
                        </Col>
                        <Col md={4}>
                        <StatsCard 
                            title="Inactive / Leave" 
                            value={inactiveEmployees} 
                            icon={<FaUserTimes />} 
                            bgClass="bg-orange"
                        />
                        </Col>
                    </Row>
                    <div className="p-5 text-center bg-white rounded-4 border border-1">
                        <div className="text-muted">Chart and Analytics Placeholder</div>
                    </div>
                </div>
              );
          case 'departments':
              return <DepartmentList />;
          case 'settings':
            return <Settings />;
          case 'add-employee':
          case 'edit-employee':
              return (
                  <EmployeeForm 
                    title={view === 'add-employee' ? "Onboard New Employee" : "Update Employee Record"}
                    employee={currentEmployee}
                    handleSave={handleSave}
                    handleCancel={() => setView('employees')}
                  />
              );
          case 'logout':
               handleLogout();
               return null;
          case 'employees':
          default:
              return (
                <div className="p-4 p-md-5">
                    {/* Stats Row */}
                    <Row className="mb-4 g-4">
                        <Col md={4}>
                        <StatsCard 
                            title="Total Workforce" 
                            value={totalEmployees} 
                            icon={<FaUsers />} 
                            bgClass="bg-purple"
                        />
                        </Col>
                        <Col md={4}>
                        <StatsCard 
                            title="Active Employees" 
                            value={activeEmployees} 
                            icon={<FaUserCheck />} 
                            bgClass="bg-green"
                        />
                        </Col>
                        <Col md={4}>
                        <StatsCard 
                            title="On Leave / Inactive" 
                            value={inactiveEmployees} 
                            icon={<FaUserTimes />} 
                            bgClass="bg-orange"
                        />
                        </Col>
                    </Row>

                    {/* Actions Row */}
                    <div className="d-flex justify-content-between align-items-end mb-4">
                        <div>
                            <h4 className="fw-bold text-dark mb-1">Employee Directory</h4>
                            <p className="text-secondary mb-0 text-sm">Manage your team members and their account permissions.</p>
                        </div>
                        <div className="d-flex gap-3">
                            <InputGroup style={{ width: '250px' }}>
                                <InputGroup.Text className="bg-white border-end-0">
                                    <FaSearch className="text-secondary" />
                                </InputGroup.Text>
                                <Form.Control 
                                    placeholder="Search employees..."
                                    className="border-start-0 ps-0 text-sm"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ fontSize: '0.9rem' }}
                                />
                            </InputGroup>
                            <Button 
                                variant="primary"
                                className="d-flex align-items-center gap-2 px-4 py-2 shadow-sm"
                                style={{ backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
                                onClick={handleAddOpen}
                            >
                                <FaPlus size={14} /> Add Employee
                            </Button>
                        </div>
                    </div>

                    {/* Main Table Card */}
                    <div className="data-table-card">
                        {loading ? (
                            <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="mt-3 text-secondary text-sm">Syncing latest data...</p>
                            </div>
                        ) : (
                            <EmployeeTable 
                            data={filteredEmployees} 
                            handleEdit={handleEditOpen} 
                            handleDelete={handleDelete} 
                            />
                        )}
                    </div>
                </div>
              );
      }
  };

  if (!isAuthenticated) {
      return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            <Login onLogin={handleLogin} />
        </>
      );
  }

  return (
    <div className="dashboard-container">
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        activeTab={view === 'add-employee' || view === 'edit-employee' ? 'employees' : view}
        onTabChange={setView}
      />
      
      <div className="main-wrapper">
        <Header />
        
        <div className="content-area">
           <ToastContainer position="top-center" autoClose={3000} theme="colored" />
           {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Crud;
