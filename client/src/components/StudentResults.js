import React, { useState, useEffect } from 'react';

const StudentResults = () => {
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    // Get student name from localStorage
    const name = localStorage.getItem('studentName') || 'Aditya Kumar Junwal';
    setStudentName(name);
  }, []);

  // Mock poll results data - will be replaced with Socket.io data
  const pollResults = {
    questionNumber: 1,
    question: "Which planet is known as the Red Planet?",
    options: [
      { id: 'A', text: 'Mars', percentage: 75, isCorrect: true },
      { id: 'B', text: 'Venus', percentage: 5, isCorrect: false },
      { id: 'C', text: 'Jupiter', percentage: 5, isCorrect: false },
      { id: 'D', text: 'Saturn', percentage: 15, isCorrect: false }
    ],
    studentAnswer: 'A' // The answer this student submitted
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Question Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Question {pollResults.questionNumber}
          </h2>
          <div className="flex items-center gap-2 text-red-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-mono font-semibold">00:15</span>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          {/* Question Header */}
          <div className="bg-gray-800 text-white p-4">
            <p className="text-lg font-medium">{pollResults.question}</p>
          </div>

          {/* Results Options */}
          <div className="p-6 space-y-4">
            {pollResults.options.map((option) => (
              <div key={option.id} className="relative">
                <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
                  {/* Option Letter */}
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-medium flex-shrink-0">
                    {option.id}
                  </div>
                  
                  {/* Option Text and Progress */}
                  <div className="flex-1 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">{option.text}</span>
                          {/* Show indicator if this was student's answer */}
                          {pollResults.studentAnswer === option.id && (
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                              Your answer
                            </span>
                          )}
                          {/* Show correct answer indicator */}
                          {option.isCorrect && (
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                              Correct
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-primary h-3 rounded-full transition-all duration-500"
                          style={{ width: `${option.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {/* Percentage Display */}
                    <div className="ml-4 text-right">
                      <span className="text-lg font-semibold text-gray-900">{option.percentage}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Waiting Message */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
            <h3 className="text-xl font-semibold text-gray-900">
              Wait for the teacher to ask a new question..
            </h3>
          </div>
          
          {/* Student Name Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-medium">
            <span className="text-lg">👋</span>
            {studentName}
          </div>
        </div>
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

export default StudentResults;