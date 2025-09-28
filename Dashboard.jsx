// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('All Courses');

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem('students')) || [];
    setStudents(savedStudents);
  }, []);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = filterCourse === 'All Courses' || student.course === filterCourse;
    return matchesSearch && matchesCourse;
  });

  const deleteStudent = (index) => {
    const updatedStudents = students.filter((_, i) => i !== index);
    setStudents(updatedStudents);
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  };

  const highAchievers = students.filter(student => student.gpa >= 3.5).length;
  const uniqueCourses = [...new Set(students.map(student => student.course))];

  // Inline styles for the table
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    border: '1px solid #ddd'
  };

  const thStyle = {
    border: '1px solid #ddd',
    padding: '12px',
    textAlign: 'left',
    backgroundColor: '#f8f9fa',
    fontWeight: 'bold'
  };

  const tdStyle = {
    border: '1px solid #ddd',
    padding: '12px',
    textAlign: 'left'
  };

  const trStyle = {
    border: '1px solid #ddd'
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', padding: '20px' }}>
      <div style={{ maxWidth: '100%', margin: '0 auto' }}>
        
        {/* Search and Filter Controls */}
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          border: '1px solid #ddd',
          marginBottom: '20px'
        }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: '15px'
          }}>
            <div style={{ flex: 1, width: '100%' }}>
              <input
                type="text"
                placeholder="Search by name or email..."
                style={{ 
                  width: '100%', 
                  padding: '10px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px' 
                }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <select
                style={{ 
                  padding: '10px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  minWidth: '150px'
                }}
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
              >
                <option value="All Courses">All Courses</option>
                {uniqueCourses.map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
              
              <button
                style={{ 
                  padding: '10px 15px', 
                  backgroundColor: '#f8f9fa', 
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  setSearchTerm('');
                  setFilterCourse('All Courses');
                }}
              >
                Clear Filters
              </button>

              <Link
                to="/add"
                style={{ 
                  padding: '10px 15px', 
                  backgroundColor: '#007bff', 
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  display: 'inline-block'
                }}
              >
                Add New Student
              </Link>
            </div>
          </div>
        </div>

        {/* Main Table */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '8px', 
          border: '1px solid #ddd',
          overflow: 'hidden'
        }}>
          {filteredStudents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>
                No students found
              </h3>
              <p style={{ marginBottom: '20px', color: '#666' }}>
                Get started by adding your first student!
              </p>
              <Link
                to="/add"
                style={{ 
                  padding: '10px 20px', 
                  backgroundColor: '#007bff', 
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  display: 'inline-block'
                }}
              >
                Add Student
              </Link>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={tableStyle}>
                <thead>
                  <tr style={trStyle}>
                    <th style={thStyle}>#</th>
                    <th style={thStyle}>First Name</th>
                    <th style={thStyle}>Last Name</th>
                    <th style={thStyle}>Gender</th>
                    <th style={thStyle}>Age</th>
                    <th style={thStyle}>Email</th>
                    <th style={thStyle}>GPA</th>
                    <th style={thStyle}>Course</th>
                    <th style={thStyle}>Residence</th>
                    <th style={thStyle}>Vacation</th>
                    <th style={thStyle}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, index) => (
                    <tr key={index} style={trStyle}>
                      <td style={tdStyle}>{index + 1}</td>
                      <td style={tdStyle}>{student.firstName}</td>
                      <td style={tdStyle}>{student.lastName}</td>
                      <td style={tdStyle}>{student.gender}</td>
                      <td style={tdStyle}>{student.age}</td>
                      <td style={tdStyle}>{student.email}</td>
                      <td style={tdStyle}>
                        <span style={{ 
                          padding: '4px 8px', 
                          borderRadius: '4px', 
                          fontSize: '12px',
                          fontWeight: 'bold',
                          backgroundColor: student.gpa >= 3.5 ? '#d4edda' : '#fff3cd',
                          color: student.gpa >= 3.5 ? '#155724' : '#856404'
                        }}>
                          {student.gpa}
                        </span>
                      </td>
                      <td style={tdStyle}>{student.course}</td>
                      <td style={tdStyle}>{student.placeOfResidence}</td>
                      <td style={tdStyle}>{student.vacationDestination}</td>
                      <td style={tdStyle}>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <Link
                            to={`/student/${index}`}
                            style={{ color: '#007bff', textDecoration: 'none' }}
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => deleteStudent(index)}
                            style={{ 
                              color: '#dc3545', 
                              background: 'none', 
                              border: 'none', 
                              cursor: 'pointer',
                              padding: 0
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary Statistics */}
        {students.length > 0 && (
          <div style={{ 
            marginTop: '20px', 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '8px',
            border: '1px solid #ddd'
          }}>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '15px',
              marginBottom: '15px'
            }}>
              <div style={{ 
                padding: '15px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{students.length}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>Total Students</div>
              </div>
              <div style={{ 
                padding: '15px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{highAchievers}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>High Achievers</div>
                <div style={{ fontSize: '12px', color: '#999' }}>GPA ≥ 3.5</div>
              </div>
              <div style={{ 
                padding: '15px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{uniqueCourses.length}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>Different Courses</div>
              </div>
            </div>
            <div style={{ textAlign: 'center', fontSize: '14px', color: '#666' }}>
              Showing {filteredStudents.length} of {students.length} student(s)
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;