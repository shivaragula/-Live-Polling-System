import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = ({ onRoleSelect }) => {
  const [selectedRole, setSelectedRole] = useState('student');
  const navigate = useNavigate();

  const handleRoleChange = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    onRoleSelect(selectedRole);
    if (selectedRole === 'teacher') {
      navigate('/teacher');
    } else {
      navigate('/student');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      {/* Header with logo */}
      <div className="mb-12">
        <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
          <span className="text-lg">⚡</span>
          Intervue Poll
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to the <span className="text-gray-900">Live Polling System</span>
        </h1>
        
        <p className="text-gray-600 text-lg mb-12 max-w-lg mx-auto">
          Please select the role that best describes you to begin using the live polling system
        </p>

        {/* Role selection cards */}
        <div className="flex flex-col sm:flex-row gap-6 mb-12 max-w-2xl mx-auto">
          {/* Student Card */}
          <div 
            className={`flex-1 p-6 rounded-2xl border-2 cursor-pointer transition-all ${
              selectedRole === 'student' 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => handleRoleChange('student')}
          >
            <div className="flex items-start gap-4">
              <div className={`w-5 h-5 rounded-full border-2 mt-1 flex items-center justify-center ${
                selectedRole === 'student' 
                  ? 'border-primary bg-primary' 
                  : 'border-gray-300'
              }`}>
                {selectedRole === 'student' && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
              <div className="text-left">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  I'm a Student
                </h3>
                <p className="text-gray-600 text-sm">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry
                </p>
              </div>
            </div>
          </div>

          {/* Teacher Card */}
          <div 
            className={`flex-1 p-6 rounded-2xl border-2 cursor-pointer transition-all ${
              selectedRole === 'teacher' 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => handleRoleChange('teacher')}
          >
            <div className="flex items-start gap-4">
              <div className={`w-5 h-5 rounded-full border-2 mt-1 flex items-center justify-center ${
                selectedRole === 'teacher' 
                  ? 'border-primary bg-primary' 
                  : 'border-gray-300'
              }`}>
                {selectedRole === 'teacher' && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
              <div className="text-left">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  I'm a Teacher
                </h3>
                <p className="text-gray-600 text-sm">
                  Submit answers and view live poll results in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={handleContinue}
          className="bg-primary hover:bg-primary-hover text-white font-medium py-4 px-12 rounded-full text-lg transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;