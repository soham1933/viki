export const exportToExcel = (students) => {
  const csvContent = "data:text/csv;charset=utf-8," 
    + "Student ID,Name,Grade,Division,House,Email\n"
    + students.map(student => 
        `${student.studentId},${student.name},${student.grade},${student.division},${student.house},${student.email}`
      ).join("\n");
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "students_data.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = () => {
  // Simple PDF export simulation
  alert('PDF export functionality would be implemented here');
};