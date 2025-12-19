import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { FaUser, FaHashtag, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const EmployeeModal = ({ show, handleClose, handleSave, employee, title }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    isActive: 0
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        age: employee.age || '',
        isActive: employee.isActive || 0
      });
    } else {
      setFormData({ name: '', age: '', isActive: 0 });
    }
  }, [employee, show]);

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

  const handleSubmit = () => {
    handleSave(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} centered backdrop="static" size="lg" contentClassName="modal-modern-content">
      <div className="modal-modern-header text-center">
        <h3 className="fw-bold text-dark m-0">{title}</h3>
        <p className="text-secondary small mt-2 mb-0">Fill in the details below to update the system record.</p>
      </div>
      
      <div className="modal-modern-body">
        <Row className="gy-4">
            <Col md={12}>
                <label className="form-label-modern">Full Name</label>
                <div className="input-group-modern">
                    <FaUser className="text-secondary opacity-50" />
                    <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input-modern"
                        placeholder="e.g. Jonathan Reeves"
                        autoFocus
                    />
                </div>
            </Col>
            
            <Col md={6}>
                <label className="form-label-modern">Employee Age</label>
                <div className="input-group-modern">
                    <FaHashtag className="text-secondary opacity-50" />
                    <input 
                        type="number" 
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        className="input-modern"
                        placeholder="e.g. 32"
                    />
                </div>
            </Col>

            <Col md={6}>
                <label className="form-label-modern">Account Status</label>
                <div 
                    className={`toggle-switch-container ${formData.isActive ? 'active' : ''}`}
                    onClick={handleToggle}
                >
                    <div className="d-flex align-items-center gap-3">
                        {formData.isActive ? 
                            <FaCheckCircle className="text-success" size={20} /> : 
                            <FaTimesCircle className="text-secondary" size={20} />
                        }
                        <div>
                            <div className="fw-bold text-dark text-sm">
                                {formData.isActive ? 'Active Employee' : 'Inactive Account'}
                            </div>
                            <div className="text-xs text-secondary">
                                {formData.isActive ? 'User has full system access' : 'User access is suspended'}
                            </div>
                        </div>
                    </div>
                    <Form.Check 
                        type="switch"
                        checked={formData.isActive === 1}
                        readOnly
                        className="pointer-events-none"
                    />
                </div>
            </Col>
        </Row>
      </div>

      <div className="modal-modern-footer justify-content-center">
        <Button variant="link" className="text-secondary text-decoration-none fw-semibold" onClick={handleClose}>
          Cancel
        </Button>
        <Button 
            className="px-4 py-2 rounded-3 fw-bold shadow-sm d-flex align-items-center gap-2"
            style={{ backgroundColor: '#4f46e5', border: 'none' }}
            onClick={handleSubmit}
        >
          {employee ? 'Save Changes' : 'Create Record'}
        </Button>
      </div>
    </Modal>
  );
};

export default EmployeeModal;
