// src/pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold mb-4">About This Project</h1>
          <p className="mb-4">This is a student management dashboard built with React.</p>
          <p className="mb-4">Features include:</p>
          <ul className="list-disc list-inside mb-4">
            <li>Add, edit, and delete student records</li>
            <li>Search and filter students</li>
            <li>Data persistence using localStorage</li>
            <li>Form validation</li>
            <li>Responsive design</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;