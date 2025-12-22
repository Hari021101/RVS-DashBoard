import React from 'react';
import { Table } from 'react-bootstrap';
import { FaEdit, FaTrash, FaUserCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

const EmployeeTable = ({ data, handleEdit, handleDelete }) => {
  return (
    <div className="table-responsive">
      <Table className="data-table mb-0" hover>
        <thead>
          <tr>
             <th className="ps-4" style={{ width: '35%' }}>Employee Profile</th>
            <th style={{ width: '20%' }}>Department</th>
            <th className="text-center">Age</th>
            <th className="text-center">Current Status</th>
            <th className="text-end pe-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((item, index) => (
              <motion.tr 
                key={item.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <td className="ps-4">
                  <div className="d-flex align-items-center">
                    <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                        <FaUserCircle size={24} className="text-primary opacity-50" />
                    </div>
                    <div>
                      <div className="fw-bold text-dark">{item.name}</div>
                      <div className="text-muted small">ID: #{item.id}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="text-secondary fw-medium small bg-light px-2 py-1 rounded border">
                    {item.department || 'Unassigned'}
                  </span>
                </td>
                <td className="text-center">
                  <span className="text-dark fw-medium">{item.age}</span>
                </td>
                <td className="text-center">
                  <span className={`badge-status ${item.isActive ? 'badge-active' : 'badge-inactive'}`}>
                    <span className="badge-dot"></span>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="text-end pe-4">
                  <div className="d-flex justify-content-end gap-2">
                    <button 
                        className="btn btn-light btn-sm d-flex align-items-center justify-content-center text-primary border" 
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => handleEdit(item.id)}
                        title="Edit"
                    >
                        <FaEdit size={14} />
                    </button>
                    <button 
                        className="btn btn-light btn-sm d-flex align-items-center justify-content-center text-danger border" 
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => handleDelete(item.id)}
                        title="Delete"
                    >
                        <FaTrash size={14} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-5 text-muted">
                <div className="py-4">
                   <p className="mb-0">No employees found in the directory.</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default EmployeeTable;
