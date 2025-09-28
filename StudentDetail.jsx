// src/pages/StudentDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm';

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem('students')) || [];
    if (id && savedStudents[id]) {
      setStudent(savedStudents[id]);
    }
  }, [id]);

  const handleUpdate = (updatedData) => {
    const savedStudents = JSON.parse(localStorage.getItem('students')) || [];
    const updatedStudents = [...savedStudents];
    updatedStudents[id] = updatedData;
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    navigate('/');
  };

  const handleDelete = () => {
    const savedStudents = JSON.parse(localStorage.getItem('students')) || [];
    const updatedStudents = savedStudents.filter((_, index) => index !== parseInt(id));
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    navigate('/');
  };

  if (!student) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentForm
        studentData={student}
        onSubmit={handleUpdate}
        onCancel={() => navigate('/')}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-lg shadow p-6 mt-4">
          <button
            onClick={handleDelete}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;