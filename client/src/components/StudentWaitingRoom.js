import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socket';

const StudentWaitingRoom = () => {
  const [studentName, setStudentName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Get student name from localStorage
    const name = localStorage.getItem('studentName');
    if (name) {
      setStudentName(name);
    }

    // Listen for new polls
    socketService.onNewPoll((poll) => {
      console.log('New poll received:', poll);
      // Store poll data and navigate to poll screen
      localStorage.setItem('currentPoll', JSON.stringify(poll));
      navigate('/student-poll');
    });

    // Listen for being kicked out
    socketService.onKickedOut(() => {
      navigate('/kicked-out');
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      {/* Header with logo */}
      <div className="mb-16">
        <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
          <span className="text-lg">⚡</span>
          Intervue Poll
        </div>
      </div>

      {/* Loading Spinner */}
      <div className="mb-8">
        <div className="relative">
          {/* Outer spinning ring */}
          <div className="w-16 h-16 border-4 border-gray-200 rounded-full animate-spin">
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
          </div>
        </div>
      </div>

      {/* Waiting Message */}
      <div className="text-center max-w-md">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Wait for the teacher to ask questions..
        </h2>
        
        {studentName && (
          <p className="text-gray-600 mt-4">
            Welcome, <span className="font-medium text-gray-900">{studentName}</span>! 
            You'll see questions here when your teacher starts a poll.
          </p>
        )}
      </div>

      {/* Connection Status (optional) */}
      <div className="mt-12 flex items-center gap-2 text-sm text-gray-500">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Connected to polling system</span>
      </div>

      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6">
        <button className="w-12 h-12 bg-primary text-white rounded-full shadow-lg hover:bg-primary-hover transition-colors flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default StudentWaitingRoom;