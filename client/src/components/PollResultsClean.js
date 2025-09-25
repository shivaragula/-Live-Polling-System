import React from 'react';
import { useNavigate } from 'react-router-dom';

const PollResultsClean = () => {
  const navigate = useNavigate();
  
  // Mock data - will be replaced with real Socket.io data
  const pollData = {
    question: "Which planet is known as the Red Planet?",
    options: [
      { id: 'A', text: 'Mars', percentage: 75, isCorrect: true },
      { id: 'B', text: 'Venus', percentage: 5, isCorrect: false },
      { id: 'C', text: 'Jupiter', percentage: 5, isCorrect: false },
      { id: 'D', text: 'Saturn', percentage: 15, isCorrect: false }
    ]
  };

  const handleViewPollHistory = () => {
    // Navigate to poll history page
    navigate('/poll-history');
  };

  const handleAskNewQuestion = () => {
    // Navigate back to question creation
    navigate('/teacher');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header with View Poll History Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={handleViewPollHistory}
            className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-6 rounded-full transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            View Poll history
          </button>
        </div>

        {/* Main Poll Results Section */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Question</h2>
            
            {/* Question Header */}
            <div className="bg-gray-800 text-white p-4 rounded-t-xl mb-0">
              <p className="text-lg font-medium">{pollData.question}</p>
            </div>

            {/* Answer Options with Percentages */}
            <div className="bg-gray-50 p-6 rounded-b-xl">
              <div className="space-y-4">
                {pollData.options.map((option) => (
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
                            <span className="font-medium text-gray-900">{option.text}</span>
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

            {/* Ask New Question Button */}
            <div className="flex justify-center mt-8">
              <button
                onClick={handleAskNewQuestion}
                className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-full transition-colors"
              >
                + Ask a new question
              </button>
            </div>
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

export default PollResultsClean;