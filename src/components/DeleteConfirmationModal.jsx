import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { FaExclamationTriangle } from 'react-icons/fa';

const DeleteConfirmationModal = ({ show, handleClose, handleConfirm, employeeName, darkMode }) => {
    return (
        <Modal show={show} onHide={handleClose} centered backdrop="static" contentClassName={darkMode ? 'bg-dark text-white' : ''}>
            <Modal.Header closeButton className={`border-0 ${darkMode ? 'bg-dark text-white' : ''}`} closeVariant={darkMode ? 'white' : undefined}>
                <Modal.Title className="text-danger d-flex align-items-center gap-2">
                    <FaExclamationTriangle />
                    Confirm Deletion
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className={`pt-0 ${darkMode ? 'bg-dark' : ''}`}>
                <p className={`mb-0 ${darkMode ? 'text-light' : 'text-secondary'}`}>
                    Are you sure you want to remove <strong>{employeeName}</strong> from the system?
                </p>
                <p className={`small mt-2 mb-0 ${darkMode ? 'text-secondary' : 'text-muted'}`}>
                    This action cannot be undone and the employee record will be permanently deleted.
                </p>
            </Modal.Body>
            <Modal.Footer className={`border-0 rounded-bottom ${darkMode ? 'bg-dark' : 'bg-light'}`}>
                <Button variant="secondary" onClick={handleClose} className="px-4">
                    Cancel
                </Button>
                <Button variant="danger" onClick={handleConfirm} className="px-4">
                    Delete Record
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DeleteConfirmationModal;
