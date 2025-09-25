import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socket';

const StudentOnboarding = () => {
  const [studentName, setStudentName] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Connect to Socket.io
    socketService.connect();

    // Listen for successful student join
    socketService.onStudentJoined((data) => {
      console.log('Student joined successfully:', data);
      localStorage.setItem('studentName', data.participant.name);
      setIsConnecting(false);
      
      // Navigate based on whether there's an active poll
      if (data.currentPoll) {
        navigate('/student-poll');
      } else {
        navigate('/student-dashboard');
      }
    });

    // Listen for name taken error
    socketService.onNameTaken((data) => {
      alert(data.message);
      setIsConnecting(false);
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, [navigate]);

  const handleNameChange = (e) => {
    setStudentName(e.target.value);
  };

  const handleContinue = () => {
    if (studentName.trim()) {
      setIsConnecting(true);
      // Join as student via Socket.io
      socketService.joinAsStudent(studentName.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleContinue();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 relative">
      {/* Header with logo */}
      <div className="mb-12">
        <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
          <span className="text-lg">⚡</span>
          Intervue Poll
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Let's Get Started
        </h1>
        
        <p className="text-gray-600 text-lg mb-12 max-w-lg mx-auto">
          If you're a student, you'll be able to <span className="font-semibold text-gray-900">submit your answers</span>, participate in live polls, and see how your responses compare with your classmates
        </p>

        {/* Name Input Section */}
        <div className="mb-12">
          <label className="block text-lg font-semibold text-gray-900 mb-4 text-left max-w-md mx-auto">
            Enter your Name
          </label>
          
          <div className="max-w-md mx-auto">
            <input
              type="text"
              value={studentName}
              onChange={handleNameChange}
              onKeyPress={handleKeyPress}
              placeholder="Rahul Bajaj"
              className="w-full px-6 py-4 bg-gray-100 border-0 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all text-lg"
              autoFocus
            />
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={handleContinue}
          disabled={!studentName.trim() || isConnecting}
          className={`font-medium py-4 px-12 rounded-full text-lg transition-all ${
            studentName.trim() && !isConnecting
              ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isConnecting ? 'Connecting...' : 'Continue'}
        </button>
      </div>

      {/* Kawaii element in bottom right */}
      <div className="fixed bottom-6 right-6">
        <div className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium text-sm shadow-lg flex items-center gap-2">
          <span className="text-lg">🌟</span>
          Kawaii
        </div>
      </div>
    </div>
  );
};

export default StudentOnboarding;