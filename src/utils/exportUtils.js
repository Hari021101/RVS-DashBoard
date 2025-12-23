/**
 * Export utilities for employee data
 */

/**
 * Export data to CSV format
 */
export const exportToCSV = (data, filename = 'employees') => {
    // Convert data to CSV format
    const headers = ['ID', 'Name', 'Age', 'Department', 'Status'];
    const csvRows = [headers.join(',')];
    
    data.forEach(employee => {
        const row = [
            employee.id,
            `"${employee.name}"`, // Wrap in quotes to handle commas
            employee.age,
            `"${employee.department || 'N/A'}"`,
            employee.isActive ? 'Active' : 'Inactive'
        ];
        csvRows.push(row.join(','));
    });
    
    const csvContent = csvRows.join('\n');
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

/**
 * Export data to Excel format using xlsx library
 */
export const exportToExcel = (data, filename = 'employees') => {
    import('xlsx').then(XLSX => {
        // Prepare data for Excel
        const excelData = data.map(employee => ({
            'ID': employee.id,
            'Name': employee.name,
            'Age': employee.age,
            'Department': employee.department || 'N/A',
            'Status': employee.isActive ? 'Active' : 'Inactive'
        }));
        
        // Create worksheet
        const worksheet = XLSX.utils.json_to_sheet(excelData);
        
        // Create workbook
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Employees');
        
        // Generate file
        XLSX.writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
    });
};
