import React from 'react';

const PollHistory = () => {
  // Mock historical poll data - will be replaced with real data from backend
  const pollHistory = [
    {
      id: 1,
      title: "Question 1",
      question: "Which planet is known as the Red Planet?",
      options: [
        { id: 'A', text: 'Mars', percentage: 75 },
        { id: 'B', text: 'Venus', percentage: 5 },
        { id: 'C', text: 'Jupiter', percentage: 5 },
        { id: 'D', text: 'Saturn', percentage: 15 }
      ],
      timestamp: "2024-01-15 10:30 AM"
    },
    {
      id: 2,
      title: "Question 2", 
      question: "Which planet is known as the Red Planet?",
      options: [
        { id: 'A', text: 'Mars', percentage: 75 },
        { id: 'B', text: 'Venus', percentage: 5 },
        { id: 'C', text: 'Jupiter', percentage: 5 },
        { id: 'D', text: 'Saturn', percentage: 15 }
      ],
      timestamp: "2024-01-15 11:45 AM"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">View Poll History</h1>
        </div>

        {/* Poll History List */}
        <div className="space-y-8">
          {pollHistory.map((poll) => (
            <div key={poll.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6">
                {/* Poll Title */}
                <h2 className="text-xl font-semibold text-gray-900 mb-6">{poll.title}</h2>
                
                {/* Question Header */}
                <div className="bg-gray-800 text-white p-4 rounded-t-xl mb-0">
                  <p className="text-lg font-medium">{poll.question}</p>
                </div>

                {/* Answer Options with Results */}
                <div className="bg-gray-50 p-6 rounded-b-xl">
                  <div className="space-y-4">
                    {poll.options.map((option) => (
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

                {/* Poll Metadata */}
                {poll.timestamp && (
                  <div className="mt-4 text-sm text-gray-500 text-right">
                    Conducted on {poll.timestamp}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (if no polls) */}
        {pollHistory.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Poll History</h3>
            <p className="text-gray-600">You haven't created any polls yet. Start by creating your first poll!</p>
          </div>
        )}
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

export default PollHistory;