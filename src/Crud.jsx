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
import DashboardView from "./components/DashboardView";
import ProfileView from "./components/ProfileView";

import DepartmentList from "./components/DepartmentList"; 
import DeleteConfirmationModal from "./components/DeleteConfirmationModal";
import Settings from "./components/Settings";
import StatsCard from "./components/StatsCard";
import "./Crud.css";

const DEPARTMENTS = ["Developer", "Human Resource", "Finance", "Marketing", "Management"];

const Crud = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [modalType, setModalType] = useState("add"); 
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [view, setView] = useState('employees'); 
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState(null);
  
  // Delete Modal State
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  // Departments list (consistent source of truth)
  const departments = DEPARTMENTS;

  // Derived stats
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.isActive).length;
  const inactiveEmployees = totalEmployees - activeEmployees;

  const deptCounts = departments.reduce((acc, dept) => {
    acc[dept] = employees.filter(e => e.department === dept).length;
    return acc;
  }, {});

  // Filtered Data
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.age.toString().includes(searchTerm);
    const matchesDept = deptFilter ? employee.department === deptFilter : true;
    return matchesSearch && matchesDept;
  });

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
      console.error("Fetch Error:", error);
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
         toast.error("Backend Unreachable: The Vite proxy could not connect to https://127.0.0.1:7071. Please ensure your backend is running.", { position: "top-center" });
      } else {
        toast.error("Failed to fetch data: " + error.message);
      }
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

  const handleTabChange = (tabId) => {
    if (tabId.startsWith('dept-')) {
        const dept = tabId.replace('dept-', '');
        setDeptFilter(dept);
        setView('employees');
    } else {
        setDeptFilter(null);
        setView(tabId);
    }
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

  const handleDelete = (id) => {
    const emp = employees.find(e => e.id === id);
    setEmployeeToDelete({ id, name: emp?.name || 'Unknown Employee' });
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;

    try {
      await EmployeeService.deleteEmployee(employeeToDelete.id);
      toast.success("Employee retired successfully.");
      fetchEmployees();
    } catch (error) {
      console.error("Delete Error:", error);
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
         toast.error("Backend Unreachable: The Vite proxy could not connect to https://127.0.0.1:7071.", { position: "top-center" });
      } else {
         toast.error("Failed to delete record: " + (error.response?.data?.message || error.message));
      }
    } finally {
      setShowDeleteModal(false);
      setEmployeeToDelete(null);
    }
  };

  const renderContent = () => {
      switch (view) {
          case 'dashboard':
              return (
                <div className="pb-5">
                    <Row className="mb-4 g-4 px-4 px-md-5 pt-4">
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
                    <DashboardView employees={employees} departments={DEPARTMENTS} />
                </div>
              );
          case 'departments':
              return (
                <DepartmentList 
                    employees={employees} 
                    departments={departments} 
                    onDepartmentClick={(dept) => handleTabChange(`dept-${dept}`)}
                />
              );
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
                    departments={departments}
                  />
              );
          case 'logout':
               handleLogout();
               return null;
          case 'profile':
              return <ProfileView />;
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
                            <h4 className="fw-bold text-dark mb-1">
                                {deptFilter ? `${deptFilter} Team` : 'Employee Directory'}
                            </h4>
                            <p className="text-secondary mb-0 text-sm">
                                {deptFilter ? `Viewing all members of the ${deptFilter} department.` : 'Manage your team members and their account permissions.'}
                            </p>
                        </div>
                        <Button 
                            variant="primary"
                            className="d-flex align-items-center gap-2 px-4 py-2 shadow-sm"
                            style={{ backgroundColor: '#4f46e5', borderColor: '#4f46e5' }}
                            onClick={handleAddOpen}
                        >
                            <FaPlus size={14} /> Add Employee
                        </Button>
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
        <Login onLogin={handleLogin} />
      );
  }

  return (
    <div className="dashboard-container">
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        activeTab={deptFilter ? `dept-${deptFilter}` : (view === 'add-employee' || view === 'edit-employee' ? 'employees' : view)}
        onTabChange={handleTabChange}
        departments={departments}
        deptCounts={deptCounts}
      />
      
      <div className="main-wrapper">
        <Header 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            onProfileClick={() => setView('profile')}
        />
        
        <div className="content-area">
           <ToastContainer position="top-center" autoClose={3000} theme="colored" />
           {renderContent()}
        </div>
      </div>
      <DeleteConfirmationModal 
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        handleConfirm={confirmDelete}
        employeeName={employeeToDelete?.name}
      />
    </div>
  );
};

export default Crud;
