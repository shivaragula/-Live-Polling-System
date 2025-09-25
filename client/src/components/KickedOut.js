import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const KickedOut = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any stored student data when kicked out
    localStorage.removeItem('studentName');
    localStorage.removeItem('studentSession');
  }, []);

  const handleTryAgain = () => {
    // Navigate back to role selection to start over
    navigate('/');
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
      <div className="max-w-lg w-full text-center">
        <div className="mb-8">
          {/* Error Icon */}
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            You've been Kicked out !
          </h1>
          
          <p className="text-gray-600 text-lg leading-relaxed">
            Looks like the teacher had removed you from the poll system. Please Try again sometime.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={handleTryAgain}
            className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-3 px-6 rounded-full transition-colors"
          >
            Try Again
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-3 px-6 rounded-full transition-colors"
          >
            Refresh Page
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-left">
              <h3 className="font-medium text-yellow-800 mb-1">What happened?</h3>
              <p className="text-sm text-yellow-700">
                The teacher removed you from the current polling session. This could be due to inappropriate behavior or technical issues.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KickedOut;