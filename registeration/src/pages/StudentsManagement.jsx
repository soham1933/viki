import React, { useState, useEffect } from 'react';
import '../styles/students.css';


export default function StudentsManagement() {
  const [showModal, setShowModal] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    grade: 'All Standards',
    division: 'All Divisions',
    house: 'All Houses'
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    grade: '',
    division: '',
    house: '',
    houseColor: '',
    aadharNumber: '',
    dateOfBirth: '',
    fatherAadhar: '',
    motherAadhar: '',
    permanentAddress: '',
    bloodGroup: '',
    gender: '',
    category: '',
    religion: '',
    placeOfBirth: {
      city: '',
      state: '',
      country: 'India'
    }
  });

  // Fetch students on component mount and when filters change
  useEffect(() => {
    fetchStudents();
  }, [filters, searchTerm]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      if (filters.grade !== 'All Standards') queryParams.append('grade', filters.grade);
      if (filters.division !== 'All Divisions') queryParams.append('division', filters.division);
      if (filters.house !== 'All Houses') queryParams.append('house', filters.house);
      if (searchTerm) queryParams.append('search', searchTerm);

      const response = await fetch(`${API_BASE_URL}/students?${queryParams}`);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
      alert('Error loading students');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Auto-set house color based on house selection
      const houseColorMap = {
        'Red House': 'red',
        'Blue House': 'blue',
        'Green House': 'green',
        'Yellow House': 'yellow'
      };

      const submitData = {
        ...formData,
        houseColor: houseColorMap[formData.house] || 'gray'
      };

      const response = await fetch(`${API_BASE_URL}/students`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      if (response.ok) {
        const newStudent = await response.json();
        setStudents([newStudent, ...students]);
        setShowModal(false);
        resetForm();
        alert('Student added successfully!');
      } else {
        const error = await response.json();
        alert(error.message);
      }
    } catch (error) {
      console.error('Error creating student:', error);
      alert('Error creating student');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      grade: '',
      division: '',
      house: '',
      houseColor: '',
      aadharNumber: '',
      dateOfBirth: '',
      fatherAadhar: '',
      motherAadhar: '',
      permanentAddress: '',
      bloodGroup: '',
      gender: '',
      category: '',
      religion: '',
      placeOfBirth: {
        city: '',
        state: '',
        country: 'India'
      }
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('placeOfBirth.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        placeOfBirth: {
          ...prev.placeOfBirth,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const deleteStudent = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/students/${studentId}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          setStudents(students.filter(student => student._id !== studentId));
          alert('Student deleted successfully!');
        } else {
          const error = await response.json();
          alert(error.message);
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Error deleting student');
      }
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const exportToExcel = () => {
    // Simple export functionality - in real app, you'd generate proper Excel file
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

  const exportToPDF = () => {
    // Simple PDF export simulation
    alert('PDF export functionality would be implemented here');
  };

  if (loading && students.length === 0) {
    return (
      <div className="students-container">
        <div className="loading">Loading students...</div>
      </div>
    );
  }

  return (
    <div className="students-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <svg width="24" height="19" viewBox="0 0 24 19" fill="none">
              <path d="M12.0001 1.375C11.7153 1.375 11.434 1.42422 11.1668 1.51914L1.30552 5.08047C0.971537 5.20352 0.750053 5.51992 0.750053 5.875C0.750053 6.23008 0.971537 6.54648 1.30552 6.66953L3.34107 7.4043C2.76451 8.31133 2.43755 9.38359 2.43755 10.5121V11.5C2.43755 12.4984 2.05787 13.5285 1.65357 14.3406C1.42505 14.7977 1.1649 15.2477 0.862553 15.6625C0.750053 15.8137 0.718412 16.0105 0.781693 16.1898C0.844975 16.3691 0.992631 16.5027 1.17544 16.5484L3.42544 17.1109C3.5731 17.1496 3.7313 17.1215 3.86138 17.0406C3.99146 16.9598 4.08287 16.8262 4.11099 16.675C4.41333 15.1703 4.26216 13.8203 4.03716 12.8535C3.92466 12.3543 3.77349 11.8445 3.56255 11.377V10.5121C3.56255 9.45039 3.92115 8.44844 4.54341 7.64687C4.99693 7.10195 5.58404 6.6625 6.2731 6.3918L11.7926 4.22266C12.0809 4.11016 12.4079 4.25078 12.5204 4.53906C12.6329 4.82734 12.4922 5.1543 12.204 5.2668L6.68443 7.43594C6.24849 7.6082 5.86529 7.87187 5.5524 8.19531L11.1633 10.2203C11.4305 10.3152 11.7118 10.3645 11.9965 10.3645C12.2813 10.3645 12.5626 10.3152 12.8297 10.2203L22.6946 6.66953C23.0286 6.55 23.2501 6.23008 23.2501 5.875C23.2501 5.51992 23.0286 5.20352 22.6946 5.08047L12.8333 1.51914C12.5661 1.42422 12.2848 1.375 12.0001 1.375Z" fill="white"/>
            </svg>
          </div>
          <div className="logo-text">
            <h1 className="logo-title">EduManage</h1>
            <p className="logo-subtitle">School Portal</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="/dashboard" className="nav-item">
            <span>Dashboard</span>
          </a>
          <a href="#" className="nav-item nav-item-active">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6.125 0.5C6.9538 0.5 7.74866 0.82924 8.33471 1.41529C8.92076 2.00134 9.25 2.7962 9.25 3.625C9.25 4.4538 8.92076 5.24866 8.33471 5.83471C7.74866 6.42076 6.9538 6.75 6.125 6.75C5.2962 6.75 4.50134 6.42076 3.91529 5.83471C3.32924 5.24866 3 4.4538 3 3.625C3 2.7962 3.32924 2.00134 3.91529 1.41529C4.50134 0.82924 5.2962 0.5 6.125 0.5Z" fill="#2563EB"/>
            </svg>
            <span>Students</span>
          </a>
          <a href="#" className="nav-item">
            <span>Teachers</span>
          </a>
          <a href="#" className="nav-item">
            <span>Subjects</span>
          </a>
          <a href="#" className="nav-item">
            <span>Schedule</span>
          </a>
          <a href="#" className="nav-item">
            <span>Reports</span>
          </a>
          <a href="#" className="nav-item">
            <span>Settings</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="page-header">
          <div className="header-content">
            <div className="header-title-section">
              <h1 className="page-title">Students Management</h1>
              <p className="page-subtitle">Manage and track all student information</p>
            </div>
            <div className="header-actions">
              <button className="notification-btn">
                <svg width="19" height="21" viewBox="0 0 19 21" fill="none">
                  <path d="M9.32811 0.5C8.6367 0.5 8.07811 1.05859 8.07811 1.75V2.5C5.22655 3.07812 3.07811 5.60156 3.07811 8.625V9.35938C3.07811 11.1953 2.40233 12.9688 1.18358 14.3438L0.894516 14.668C0.566391 15.0352 0.488266 15.5625 0.687485 16.0117C0.886703 16.4609 1.33592 16.75 1.82811 16.75H16.8281C17.3203 16.75 17.7656 16.4609 17.9687 16.0117C18.1719 15.5625 18.0898 15.0352 17.7617 14.668L17.4726 14.3438C16.2539 12.9688 15.5781 11.1992 15.5781 9.35938V8.625C15.5781 5.60156 13.4297 3.07812 10.5781 2.5V1.75C10.5781 1.05859 10.0195 0.5 9.32811 0.5Z" fill="#9CA3AF"/>
                </svg>
              </button>
              <div className="user-profile">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/355e4e5759329ad3c5e4b1b73b594d95d2a0acbf?width=96" alt="Sarah Johnson" className="user-avatar" />
                <span className="user-name">Soham bandbe</span>
              </div>
            </div>
          </div>
        </header>

        {/* Actions Bar */}
        <div className="actions-bar">
          <div className="actions-left">
            <button className="btn-primary" onClick={() => setShowModal(true)}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M7.67188 1.5C7.67188 0.946875 7.225 0.5 6.67188 0.5C6.11875 0.5 5.67188 0.946875 5.67188 1.5V5.5H1.67188C1.11875 5.5 0.671875 5.94687 0.671875 6.5C0.671875 7.05312 1.11875 7.5 1.67188 7.5H5.67188V11.5C5.67188 12.0531 6.11875 12.5 6.67188 12.5C7.225 12.5 7.67188 12.0531 7.67188 11.5V7.5H11.6719C12.225 7.5 12.6719 7.05312 12.6719 6.5C12.6719 5.94687 12.225 5.5 11.6719 5.5H7.67188V1.5Z" fill="white"/>
              </svg>
              <span>Add Student</span>
            </button>
            <button className="btn-success" onClick={exportToExcel}>
              <span>Export XLS</span>
            </button>
            <button className="btn-danger" onClick={exportToPDF}>
              <span>Export PDF</span>
            </button>
          </div>
          <div className="actions-right">
            <input 
              type="search" 
              placeholder="Search students..." 
              className="search-input" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="filter-select"
              value={filters.grade}
              onChange={(e) => handleFilterChange('grade', e.target.value)}
            >
              <option>All Standards</option>
              <option>Grade 1</option>
              <option>Grade 2</option>
              <option>Grade 3</option>
              <option>Grade 4</option>
              <option>Grade 5</option>
            </select>
            <select 
              className="filter-select"
              value={filters.division}
              onChange={(e) => handleFilterChange('division', e.target.value)}
            >
              <option>All Divisions</option>
              <option>A</option>
              <option>B</option>
              <option>C</option>
            </select>
            <select 
              className="filter-select"
              value={filters.house}
              onChange={(e) => handleFilterChange('house', e.target.value)}
            >
              <option>All Houses</option>
              <option>Red House</option>
              <option>Blue House</option>
              <option>Green House</option>
            </select>
          </div>
        </div>

        {/* Students Table */}
        <div className="table-container">
          <table className="students-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Standard</th>
                <th>Division</th>
                <th>House</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student._id}>
                  <td className="student-id">{student.studentId}</td>
                  <td>
                    <div className="student-info">
                      <img src={student.avatar || 'https://api.builder.io/api/v1/image/assets/TEMP/56001bf8c1143234795ca7931912a3073a4c841b?width=64'} 
                           alt={student.name} 
                           className="student-avatar" 
                      />
                      <span className="student-name">{student.name}</span>
                    </div>
                  </td>
                  <td>{student.grade}</td>
                  <td>{student.division}</td>
                  <td>
                    <span className={`house-badge house-${student.houseColor}`}>
                      {student.house}
                    </span>
                  </td>
                  <td className="student-email">{student.email}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn action-btn-view" title="View Student">
                        <svg width="17" height="15" viewBox="0 0 17 15" fill="none">
                          <path d="M8.29692 1.625C6.08755 1.625 4.31841 2.63125 3.03052 3.82891C1.75083 5.01562 0.894971 6.4375 0.490283 7.41367C0.400049 7.62969 0.400049 7.87031 0.490283 8.08633C0.894971 9.0625 1.75083 10.4844 3.03052 11.6711C4.31841 12.8687 6.08755 13.875 8.29692 13.875C10.5063 13.875 12.2754 12.8687 13.5633 11.6711C14.843 10.4816 15.6989 9.0625 16.1063 8.08633C16.1965 7.87031 16.1965 7.62969 16.1063 7.41367C15.6989 6.4375 14.843 5.01562 13.5633 3.82891C12.2754 2.63125 10.5063 1.625 8.29692 1.625Z" fill="#2563EB"/>
                        </svg>
                      </button>
                      <button className="action-btn action-btn-edit" title="Edit Student">
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                          <path d="M13.0672 1.34341C12.4684 0.74458 11.5004 0.74458 10.9016 1.34341L10.0785 2.16372L12.7555 4.84067L13.5785 4.01763C14.1773 3.4188 14.1773 2.45083 13.5785 1.852L13.0672 1.34341Z" fill="#16A34A"/>
                        </svg>
                      </button>
                      <button 
                        className="action-btn action-btn-delete" 
                        onClick={() => deleteStudent(student._id)}
                        title="Delete Student"
                      >
                        <svg width="13" height="15" viewBox="0 0 13 15" fill="none">
                          <path d="M3.86875 1.23398L3.67188 1.625H1.04688C0.562891 1.625 0.171875 2.01602 0.171875 2.5C0.171875 2.98398 0.562891 3.375 1.04688 3.375H11.5469C12.0309 3.375 12.4219 2.98398 12.4219 2.5C12.4219 2.01602 12.0309 1.625 11.5469 1.625H8.92188L8.725 1.23398C8.57734 0.935938 8.27383 0.75 7.94297 0.75H4.65078C4.31992 0.75 4.01641 0.935938 3.86875 1.23398Z" fill="#DC2626"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {students.length === 0 && !loading && (
            <div className="no-data">
              <p>No students found. {searchTerm ? 'Try changing your search criteria.' : 'Add your first student!'}</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="pagination">
          <p className="pagination-info">Showing {students.length} of {students.length} results</p>
          <div className="pagination-controls">
            <button className="pagination-btn">Previous</button>
            <button className="pagination-btn pagination-btn-active">1</button>
            <button className="pagination-btn">Next</button>
          </div>
        </div>
      </main>

      {/* Add Student Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                <svg width="30" height="24" viewBox="0 0 30 24" fill="none">
                  <path d="M4.5 6C4.5 4.4087 5.13214 2.88258 6.25736 1.75736C7.38258 0.632141 8.9087 0 10.5 0C12.0913 0 13.6174 0.632141 14.7426 1.75736C15.8679 2.88258 16.5 4.4087 16.5 6C16.5 7.5913 15.8679 9.11742 14.7426 10.2426C13.6174 11.3679 12.0913 12 10.5 12C8.9087 12 7.38258 11.3679 6.25736 10.2426C5.13214 9.11742 4.5 7.5913 4.5 6ZM23.625 14.625V11.625H20.625C20.0016 11.625 19.5 11.1234 19.5 10.5C19.5 9.87656 20.0016 9.375 20.625 9.375H23.625V6.375C23.625 5.75156 24.1266 5.25 24.75 5.25C25.3734 5.25 25.875 5.75156 25.875 6.375V9.375H28.875C29.4984 9.375 30 9.87656 30 10.5C30 11.1234 29.4984 11.625 28.875 11.625H25.875V14.625C25.875 15.2484 25.3734 15.75 24.75 15.75C24.1266 15.75 23.625 15.2484 23.625 14.625Z" fill="white"/>
                </svg>
                <h2>Add New Student</h2>
              </div>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <svg width="15" height="21" viewBox="0 0 15 21" fill="none">
                  <path d="M13.3828 6.38281C13.8711 5.89453 13.8711 5.10156 13.3828 4.61328C12.8945 4.125 12.1016 4.125 11.6133 4.61328L7.5 8.73047L3.38281 4.61719C2.89453 4.12891 2.10156 4.12891 1.61328 4.61719C1.125 5.10547 1.125 5.89844 1.61328 6.38672L5.73047 10.5L1.61719 14.6172C1.12891 15.1055 1.12891 15.8984 1.61719 16.3867C2.10547 16.875 2.89844 16.875 3.38672 16.3867L7.5 12.2695L11.6172 16.3828C12.1055 16.8711 12.8984 16.8711 13.3867 16.3828C13.875 15.8945 13.875 15.1016 13.3867 14.6133L9.26953 10.5L13.3828 6.38281Z" fill="white"/>
                </svg>
              </button>
            </div>

            <form className="student-form" onSubmit={handleSubmit}>
              <div className="form-upload">
                <div className="upload-circle">
                  <svg width="30" height="31" viewBox="0 0 30 31" fill="none">
                    <path d="M8.73633 4.54688L8.12695 6.375H3.75C1.68164 6.375 0 8.05664 0 10.125V25.125C0 27.1934 1.68164 28.875 3.75 28.875H26.25C28.3184 28.875 30 27.1934 30 25.125V10.125C30 8.05664 28.3184 6.375 26.25 6.375H21.873L21.2637 4.54688C20.8828 3.39844 19.8105 2.625 18.5977 2.625H11.4023C10.1895 2.625 9.11719 3.39844 8.73633 4.54688ZM15 12C16.4918 12 17.9226 12.5926 18.9775 13.6475C20.0324 14.7024 20.625 16.1332 20.625 17.625C20.625 19.1168 20.0324 20.5476 18.9775 21.6025C17.9226 22.6574 16.4918 23.25 15 23.25C13.5082 23.25 12.0774 22.6574 11.0225 21.6025C9.96763 20.5476 9.375 19.1168 9.375 17.625C9.375 16.1332 9.96763 14.7024 11.0225 13.6475C12.0774 12.5926 13.5082 12 15 12Z" fill="#9CA3AF"/>
                  </svg>
                </div>
                <div className="upload-btn">
                  <svg width="14" height="15" viewBox="0 0 14 15" fill="none">
                    <path d="M7.875 2.9375C7.875 2.45352 7.48398 2.0625 7 2.0625C6.51602 2.0625 6.125 2.45352 6.125 2.9375V6.875H2.1875C1.70352 6.875 1.3125 7.26602 1.3125 7.75C1.3125 8.23398 1.70352 8.625 2.1875 8.625H6.125V12.5625C6.125 13.0465 6.51602 13.4375 7 13.4375C7.48398 13.4375 7.875 13.0465 7.875 12.5625V8.625H11.8125C12.2965 8.625 12.6875 8.23398 12.6875 7.75C12.6875 7.26602 12.2965 6.875 11.8125 6.875H7.875V2.9375Z" fill="white"/>
                  </svg>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group form-group-full">
                  <label>
                    Student Name<span className="required">*</span>
                    <span className="label-note">(as on Aadhar card)</span>
                  </label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name as on Aadhar card" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>
                    Student Aadhar Number<span className="required">*</span>
                  </label>
                  <input 
                    type="text" 
                    name="aadharNumber"
                    value={formData.aadharNumber}
                    onChange={handleInputChange}
                    placeholder="XXXX XXXX XXXX" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>
                    Date of Birth<span className="required">*</span>
                    <span className="label-note">(auto-populated from Aadhar)</span>
                  </label>
                  <input 
                    type="date" 
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>
                    Father's Aadhar Number<span className="required">*</span>
                  </label>
                  <input 
                    type="text" 
                    name="fatherAadhar"
                    value={formData.fatherAadhar}
                    onChange={handleInputChange}
                    placeholder="XXXX XXXX XXXX" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>
                    Mother's Aadhar Number<span className="required">*</span>
                  </label>
                  <input 
                    type="text" 
                    name="motherAadhar"
                    value={formData.motherAadhar}
                    onChange={handleInputChange}
                    placeholder="XXXX XXXX XXXX" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>
                    Email<span className="required">*</span>
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="student@school.edu" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>
                    Grade<span className="required">*</span>
                  </label>
                  <select 
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Grade</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 2">Grade 2</option>
                    <option value="Grade 3">Grade 3</option>
                    <option value="Grade 4">Grade 4</option>
                    <option value="Grade 5">Grade 5</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    Division<span className="required">*</span>
                  </label>
                  <select 
                    name="division"
                    value={formData.division}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Division</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    House<span className="required">*</span>
                  </label>
                  <select 
                    name="house"
                    value={formData.house}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select House</option>
                    <option value="Red House">Red House</option>
                    <option value="Blue House">Blue House</option>
                    <option value="Green House">Green House</option>
                  </select>
                </div>

                <div className="form-group form-group-full">
                  <label>
                    Permanent Address<span className="required">*</span>
                  </label>
                  <textarea 
                    name="permanentAddress"
                    value={formData.permanentAddress}
                    onChange={handleInputChange}
                    placeholder="Enter complete permanent address" 
                    rows="3"
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>
                    Blood Group<span className="required">*</span>
                  </label>
                  <select 
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    Gender<span className="required">*</span>
                  </label>
                  <select 
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    Category<span className="required">*</span>
                  </label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Religion / Caste</label>
                  <input 
                    type="text" 
                    name="religion"
                    value={formData.religion}
                    onChange={handleInputChange}
                    placeholder="Enter religion/caste" 
                  />
                </div>

                <div className="form-group form-group-full">
                  <label>
                    Place of Birth<span className="required">*</span>
                  </label>
                  <div className="place-grid">
                    <select 
                      name="placeOfBirth.city"
                      value={formData.placeOfBirth.city}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select City</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Chennai">Chennai</option>
                    </select>
                    <select 
                      name="placeOfBirth.state"
                      value={formData.placeOfBirth.state}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select State</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Delhi">Delhi</option>
                    </select>
                    <select 
                      name="placeOfBirth.country"
                      value={formData.placeOfBirth.country}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="India">India</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  <svg width="13" height="16" viewBox="0 0 13 16" fill="none">
                    <path d="M10.8313 4.70627C11.2219 4.31565 11.2219 3.68127 10.8313 3.29065C10.4406 2.90002 9.80627 2.90002 9.41565 3.29065L6.12502 6.5844L2.83127 3.29377C2.44065 2.90315 1.80627 2.90315 1.41565 3.29377C1.02502 3.6844 1.02502 4.31877 1.41565 4.7094L4.7094 8.00002L1.41877 11.2938C1.02815 11.6844 1.02815 12.3188 1.41877 12.7094C1.8094 13.1 2.44377 13.1 2.8344 12.7094L6.12502 9.41565L9.41877 12.7063C9.8094 13.0969 10.4438 13.0969 10.8344 12.7063C11.225 12.3156 11.225 11.6813 10.8344 11.2906L7.54065 8.00002L10.8313 4.70627Z" fill="#374151"/>
                  </svg>
                  <span>Cancel</span>
                </button>
                <button type="submit" className="btn-submit">
                  <svg width="15" height="16" viewBox="0 0 15 16" fill="none">
                    <path d="M2.5 1C1.39688 1 0.5 1.89688 0.5 3V13C0.5 14.1031 1.39688 15 2.5 15H12.5C13.6031 15 14.5 14.1031 14.5 13V5.41563C14.5 4.88438 14.2906 4.375 13.9156 4L11.5 1.58438C11.125 1.20938 10.6156 1 10.0844 1H2.5Z" fill="white"/>
                  </svg>
                  <span>Save Student</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}