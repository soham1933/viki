import { useState } from 'react'
import './App.css'
import StudentsManagement from './pages/StudentsManagement';
import PerformanceDashboard from './pages/PerformanceDashboard';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; 


function App() {


  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<PerformanceDashboard />} />
          <Route path="/StudentsManagement" element={<StudentsManagement />} />
          <Route path="/PerformanceDashboard" element={<PerformanceDashboard />} />



          {/* Add other routes as needed */}
        </Routes>
      </div>
    </Router>
  )
}

export default App
