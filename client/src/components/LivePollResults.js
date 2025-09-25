import React, { useState, useEffect } from 'react';

const LivePollResults = () => {
  const [activeTab, setActiveTab] = useState('participants');
  const [chatMessage, setChatMessage] = useState('');
  
  // Mock data - will be replaced with real Socket.io data
  const pollData = {
    question: "Which planet is known as the Red Planet?",
    options: [
      { id: 'A', text: 'Mars', votes: 8, isCorrect: true },
      { id: 'B', text: 'Venus', votes: 2, isCorrect: false },
      { id: 'C', text: 'Jupiter', votes: 1, isCorrect: false },
      { id: 'D', text: 'Saturn', votes: 3, isCorrect: false }
    ],
    totalVotes: 14
  };

  const chatMessages = [
    { id: 1, user: 'User 1', message: 'Hey There , how can I help?', timestamp: '10:30' },
    { id: 2, user: 'User 2', message: 'Nothing bro, just chill!!', timestamp: '10:32' }
  ];

  const participants = [
    { id: 1, name: 'Rahul Arora', status: 'online' },
    { id: 2, name: 'Pushpender Rautela', status: 'online' },
    { id: 3, name: 'Rijul Zalpuri', status: 'online' },
    { id: 4, name: 'Nadeem N', status: 'online' },
    { id: 5, name: 'Ashwin Sharma', status: 'online' }
  ];

  const getVotePercentage = (votes) => {
    return pollData.totalVotes > 0 ? (votes / pollData.totalVotes) * 100 : 0;
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // Socket.io logic will be added here
      console.log('Sending message:', chatMessage);
      setChatMessage('');
    }
  };

  const handleKickOut = (participantId, participantName) => {
    // Socket.io logic to kick out participant
    console.log('Kicking out participant:', participantName);
  };

  const handleAskNewQuestion = () => {
    // Navigate back to question creation
    console.log('Ask new question');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Poll Results Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Question</h2>
              
              {/* Question Header */}
              <div className="bg-gray-800 text-white p-4 rounded-t-xl mb-0">
                <p className="text-lg font-medium">{pollData.question}</p>
              </div>

              {/* Answer Options */}
              <div className="bg-gray-50 p-6 rounded-b-xl">
                <div className="space-y-4">
                  {pollData.options.map((option, index) => {
                    const percentage = getVotePercentage(option.votes);
                    return (
                      <div key={option.id} className="relative">
                        <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
                          {/* Option Letter */}
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-medium">
                            {option.id}
                          </div>
                          
                          {/* Option Text and Progress */}
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium text-gray-900">{option.text}</span>
                              <span className="text-sm text-gray-600">{option.votes} votes</span>
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Ask New Question Button */}
              <div className="flex justify-center mt-6">
                <button
                  onClick={handleAskNewQuestion}
                  className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-6 rounded-full transition-colors"
                >
                  + Ask a new question
                </button>
              </div>
            </div>
          </div>

          {/* Chat/Participants Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* Tab Headers */}
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                    activeTab === 'chat'
                      ? 'text-primary border-b-2 border-primary bg-primary/5'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Chat
                </button>
                <button
                  onClick={() => setActiveTab('participants')}
                  className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                    activeTab === 'participants'
                      ? 'text-primary border-b-2 border-primary bg-primary/5'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Participants
                </button>
              </div>

              {/* Tab Content */}
              <div className="h-96 flex flex-col">
                {activeTab === 'chat' ? (
                  <>
                    {/* Chat Messages */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                      {chatMessages.map((msg) => (
                        <div key={msg.id} className="space-y-1">
                          <div className="text-xs text-primary font-medium">{msg.user}</div>
                          <div className="bg-gray-800 text-white p-3 rounded-lg text-sm max-w-xs">
                            {msg.message}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-gray-200">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="Type a message..."
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button
                          onClick={handleSendMessage}
                          className="bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-hover transition-colors"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Participants List */
                  <div className="flex-1 overflow-y-auto">
                    {/* Participants Header */}
                    <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                      <div className="flex justify-between items-center text-sm font-medium text-gray-700">
                        <span>Name</span>
                        <span>Action</span>
                      </div>
                    </div>
                    
                    {/* Participants List */}
                    <div className="divide-y divide-gray-100">
                      {participants.map((participant) => (
                        <div key={participant.id} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${
                              participant.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                            }`}></div>
                            <span className="text-sm text-gray-900 font-medium">{participant.name}</span>
                          </div>
                          <button
                            onClick={() => handleKickOut(participant.id, participant.name)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                          >
                            Kick out
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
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

export default LivePollResults;