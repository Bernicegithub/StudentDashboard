// components/StudentList.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const StudentList = ({ 
  students, 
  onDelete, 
  searchTerm = '', 
  filterCourse = '',
  showActions = true 
}) => {
  // Filter students based on search and course filter
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = !filterCourse || student.course === filterCourse;
    
    return matchesSearch && matchesCourse;
  });

  const getGpaColor = (gpa) => {
    if (gpa >= 3.5) return 'text-green-600 bg-green-100';
    if (gpa >= 2.5) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  if (filteredStudents.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-lg shadow-lg"> {/* Increased padding */}
        <div className="text-gray-400 text-8xl mb-6">📚</div> {/* Larger icon */}
        <h3 className="text-2xl font-semibold text-gray-600 mb-4"> {/* Larger text */}
          {students.length === 0 ? 'No students found' : 'No students match your filters'}
        </h3>
        <p className="text-lg text-gray-500 mb-6"> {/* Larger text */}
          {students.length === 0 
            ? 'Get started by adding your first student!' 
            : 'Try adjusting your search criteria'}
        </p>
        {students.length === 0 && (
          <Link 
            to="/add" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium" 
          >
            Add Your First Student
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"> {/* Increased gap */}
      {filteredStudents.map((student) => (
        <div key={student.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 card-hover transform hover:-translate-y-1"> {/* Enhanced hover effects */}
          <div className="p-8"> {/* Increased padding */}
            {/* Student Header */}
            <div className="flex items-start justify-between mb-6"> {/* Increased margin */}
              <div className="flex items-center space-x-4"> {/* Increased spacing */}
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"> {/* Larger avatar */}
                  <span className="text-blue-600 font-bold text-xl"> {/* Larger text */}
                    {getInitials(student.firstName, student.lastName)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1"> {/* Larger text */}
                    {student.firstName} {student.lastName}
                  </h3>
                  <p className="text-gray-600 text-base">{student.email}</p> {/* Larger text */}
                </div>
              </div>
              <span className={`px-3 py-2 rounded-full text-sm font-medium ${getGpaColor(student.gpa)}`}> {/* Larger badge */}
                GPA: {student.gpa}
              </span>
            </div>
            
            {/* Student Details */}
            <div className="space-y-3 text-base text-gray-600 mb-6"> {/* Increased spacing and text size */}
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Course:</span>
                <span className="font-semibold text-gray-700">{student.course}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Age:</span>
                <span>{student.age} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Gender:</span>
                <span>{student.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Residence:</span>
                <span>{student.placeOfResidence}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Vacation:</span>
                <span className="text-blue-600 font-semibold">{student.vacationDestination}</span>
              </div>
            </div>

            {/* Bio Preview */}
            {student.bio && (
              <div className="mt-4 pt-4 border-t border-gray-200"> {/* Increased spacing */}
                <p className="text-base text-gray-500 line-clamp-2">{student.bio}</p> {/* Larger text */}
              </div>
            )}

            {/* Actions */}
            {showActions && (
              <div className="mt-6 flex space-x-3"> {/* Increased spacing */}
                <Link
                  to={`/student/${student.id}`}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-center px-4 py-3 rounded-lg text-base font-medium transition duration-200" 
                >
                  View Details
                </Link>
                <button
                  onClick={() => onDelete(student.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg text-base font-medium transition duration-200" 
                  title="Delete student"
                >
                  🗑️ Delete
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentList;