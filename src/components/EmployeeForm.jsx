import React, { useState, useEffect } from 'react';
import { Button, Row, Col, Card } from 'react-bootstrap';
import { FaUser, FaHashtag, FaCheckCircle, FaTimesCircle, FaArrowLeft, FaSave, FaBuilding } from 'react-icons/fa';

const EmployeeForm = ({ handleCancel, handleSave, employee, title, departments = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    department: '',
    isActive: 0
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        age: employee.age || '',
        department: employee.department || '',
        isActive: employee.isActive || 0
      });
    } else {
      setFormData({ name: '', age: '', department: '', isActive: 0 });
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : value
    }));
  };

  const handleToggle = () => {
      setFormData(prev => ({ ...prev, isActive: prev.isActive ? 0 : 1 }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSave(formData);
  };

  return (
    <div className="p-4 fade-in w-100" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="d-flex align-items-center justify-content-between mb-4">
            <div>
                 <Button variant="link" className="text-decoration-none text-secondary p-0 mb-2 d-flex align-items-center gap-2" onClick={handleCancel}>
                    <FaArrowLeft size={14} /> Back to Directory
                </Button>
                <h3 className="fw-bold text-dark m-0">{title}</h3>
            </div>
        </div>

        <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="p-4 p-md-5 bg-white">
                <form onSubmit={handleSubmit}>
                    <Row className="gy-4">
                        <Col md={6}>
                            <label className="form-label-modern mb-2">Full Name</label>
                            <div className="input-group-modern">
                                <FaUser className="text-secondary opacity-50" />
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="input-modern ms-2"
                                    placeholder="e.g. Jonathan Reeves"
                                    autoFocus
                                    required
                                    style={{ width: '100%' }}
                                />
                            </div>
                        </Col>
                        
                        <Col md={6}>
                            <label className="form-label-modern mb-2">Employee Age</label>
                            <div className="input-group-modern">
                                <FaHashtag className="text-secondary opacity-50" />
                                <input 
                                    type="number" 
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    className="input-modern ms-2"
                                    placeholder="e.g. 32"
                                    required
                                    style={{ width: '100%' }}
                                />
                            </div>
                        </Col>

                        <Col md={6}>
                            <label className="form-label-modern mb-2">Department</label>
                            <div className="input-group-modern">
                                <FaBuilding className="text-secondary opacity-50" />
                                <select 
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    className="input-modern ms-2 bg-transparent border-0"
                                    style={{ width: '100%', outline: 'none' }}
                                    required
                                >
                                    <option value="" disabled>Select Department</option>
                                    {departments.map(dept => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                        </Col>

                        <Col md={6}>
                            <label className="form-label-modern mb-2">Account Status</label>
                            <div 
                                className={`toggle-switch-container ${formData.isActive ? 'active' : ''}`}
                                onClick={handleToggle}
                            >
                                <div className="d-flex align-items-center gap-3">
                                    {formData.isActive ? 
                                        <FaCheckCircle className="text-success" size={20} /> : 
                                        <FaTimesCircle className="text-secondary" size={20} />
                                    }
                                    <div className="lh-1">
                                        <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
                                            {formData.isActive ? 'Active' : 'Inactive'}
                                        </div>
                                    </div>
                                </div>
                                <div className={`badge ${formData.isActive ? 'bg-success' : 'bg-secondary'} bg-opacity-10 text-${formData.isActive ? 'success' : 'secondary'}`} style={{ fontSize: '0.7rem' }}>
                                    {formData.isActive ? 'ON' : 'OFF'}
                                </div>
                            </div>
                        </Col>

                        <Col md={12}>
                            <div className="d-flex justify-content-end gap-3 mt-4 pt-3 border-top">
                                <Button 
                                    variant="light" 
                                    className="px-4 py-2 rounded-3 fw-bold text-secondary bg-light" 
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </Button>
                                <Button 
                                    type="submit"
                                    className="px-5 py-2 rounded-3 fw-bold shadow-sm d-flex align-items-center gap-2"
                                    style={{ backgroundColor: '#4f46e5', border: 'none' }}
                                >
                                    <FaSave /> {employee ? 'Update Record' : 'Save Employee'}
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </form>
            </div>
        </Card>
    </div>
  );
};

export default EmployeeForm;
