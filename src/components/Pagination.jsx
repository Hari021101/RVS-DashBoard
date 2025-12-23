import React from 'react';
import { Button } from 'react-bootstrap';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Pagination = ({ 
    currentPage, 
    totalPages, 
    totalItems, 
    itemsPerPage, 
    onPageChange,
    darkMode 
}) => {
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);
    
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;
        
        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            }
        }
        
        return pages;
    };
    
    if (totalPages <= 1) return null;
    
    return (
        <div className={`d-flex justify-content-between align-items-center mt-4 ${darkMode ? 'text-light' : ''}`}>
            <div className="text-sm text-secondary">
                Showing <strong>{startItem}</strong> to <strong>{endItem}</strong> of <strong>{totalItems}</strong> entries
            </div>
            
            <div className="d-flex gap-2">
                <Button
                    variant={darkMode ? "outline-light" : "outline-secondary"}
                    size="sm"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="d-flex align-items-center gap-1"
                >
                    <FaChevronLeft size={12} /> Previous
                </Button>
                
                {getPageNumbers().map((page, index) => (
                    page === '...' ? (
                        <span key={`ellipsis-${index}`} className="px-2 d-flex align-items-center">...</span>
                    ) : (
                        <Button
                            key={page}
                            variant={currentPage === page ? "primary" : (darkMode ? "outline-light" : "outline-secondary")}
                            size="sm"
                            onClick={() => onPageChange(page)}
                            style={{ minWidth: '35px' }}
                        >
                            {page}
                        </Button>
                    )
                ))}
                
                <Button
                    variant={darkMode ? "outline-light" : "outline-secondary"}
                    size="sm"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="d-flex align-items-center gap-1"
                >
                    Next <FaChevronRight size={12} />
                </Button>
            </div>
        </div>
    );
};

export default Pagination;
