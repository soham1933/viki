const API_BASE_URL = 'http://localhost:5000/api';

// Fetch students with optional filters and search term
export const fetchStudents = async (filters, searchTerm) => {
  const queryParams = new URLSearchParams();
  
  if (filters.grade !== 'All Standards') queryParams.append('grade', filters.grade);
  if (filters.division !== 'All Divisions') queryParams.append('division', filters.division);
  if (filters.house !== 'All Houses') queryParams.append('house', filters.house);
  if (searchTerm) queryParams.append('search', searchTerm);

  const response = await fetch(`${API_BASE_URL}/students?${queryParams}`);
  if (!response.ok) {
    throw new Error('Failed to fetch students');
  }
  return response.json();
};

// Create a new student
export const createStudent = async (studentData) => {
  const response = await fetch(`${API_BASE_URL}/students`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(studentData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create student');
  }
  return response.json();
};

// Delete a student by ID
export const deleteStudent = async (studentId) => {
  const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to delete student');
  }
  return response.json();
};