import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socket';

const TeacherLivePoll = () => {
  const [activeTab, setActiveTab] = useState('participants');
  const [isActive, setIsActive] = useState(true);
  const [pollData, setPollData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [participants, setParticipants] = useState([]);
  const navigate = useNavigate();

  // Load poll data and set up Socket.io listeners
  useEffect(() => {
    // Connect and join as teacher
    socketService.connect();
    socketService.joinAsTeacher();

    // Listen for teacher joined event with current state
    socketService.onTeacherJoined((data) => {
      console.log('Teacher joined:', data);
      if (data.currentPoll) {
        setPollData(data.currentPoll);
        setTimeLeft(data.currentPoll.timeLeft || data.currentPoll.timeLimit);
        setIsActive(data.currentPoll.isActive);
      }
      setParticipants(data.participants || []);
    });

    // Listen for vote updates
    socketService.onVoteUpdate((data) => {
      console.log('Vote update:', data);
      setPollData(data.poll);
      setParticipants(prev => 
        prev.map(p => 
          p.id === data.participant.id ? data.participant : p
        )
      );
    });

    // Listen for timer updates
    socketService.onTimerUpdate((data) => {
      setTimeLeft(data.timeLeft);
    });

    // Listen for poll ended
    socketService.onPollEnded((data) => {
      console.log('Poll ended:', data);
      setIsActive(false);
      setPollData(data.poll);
    });

    // Listen for participant events
    socketService.onParticipantJoined((participant) => {
      setParticipants(prev => [...prev, participant]);
    });

    socketService.onParticipantLeft((data) => {
      setParticipants(prev => prev.filter(p => p.id !== data.participantId));
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, []);



  const chatMessages = [
    { id: 1, user: 'Rahul Arora', message: 'This is a tough question!', timestamp: '10:30' },
    { id: 2, user: 'Pushpender Rautela', message: 'I think it\'s Mars', timestamp: '10:31' }
  ];

  // Timer countdown
  React.useEffect(() => {
    if (timeLeft > 0 && isActive && pollData) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [timeLeft, isActive, pollData]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getVotePercentage = (votes) => {
    return pollData && pollData.totalVotes > 0 ? Math.round((votes / pollData.totalVotes) * 100) : 0;
  };

  const handleEndPoll = () => {
    socketService.endPoll();
    setIsActive(false);
    setTimeLeft(0);
  };

  const handleKickParticipant = (participantId) => {
    socketService.kickParticipant(participantId);
  };

  const handleAskNewQuestion = () => {
    navigate('/teacher');
  };

  // Show loading if poll data is not loaded yet
  if (!pollData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading poll...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Poll Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* Question Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Question {pollData.questionNumber}
                  </h2>
                  <div className="flex items-center gap-2 text-red-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
                  </div>
                </div>

                {/* Question Text */}
                <div className="bg-gray-800 text-white p-4 rounded-xl">
                  <p className="text-lg font-medium">{pollData.question}</p>
                </div>
              </div>

              {/* Live Results */}
              <div className="p-6">
                <div className="space-y-4">
                  {pollData.options.map((option) => {
                    const percentage = getVotePercentage(option.votes);
                    return (
                      <div key={option.id} className="relative">
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          {/* Option Letter */}
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-medium flex-shrink-0">
                            {option.id}
                          </div>
                          
                          {/* Option Text and Progress */}
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium text-gray-900">{option.text}</span>
                              <span className="text-sm text-gray-600">{option.votes} votes</span>
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 rounded-full h-3">
                              <div 
                                className="bg-primary h-3 rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Poll Controls */}
                <div className="mt-6 flex justify-center gap-4">
                  {isActive ? (
                    <button
                      onClick={handleEndPoll}
                      className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-6 rounded-full transition-colors"
                    >
                      End Poll
                    </button>
                  ) : (
                    <div className="text-center">
                      <p className="text-lg font-medium text-gray-900 mb-4">
                        Poll has ended
                      </p>
                      <button 
                        onClick={handleAskNewQuestion}
                        className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-6 rounded-full transition-colors"
                      >
                        + Ask a new question
                      </button>
                    </div>
                  )}
                </div>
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
                          <div className="bg-gray-100 p-3 rounded-lg text-sm">
                            {msg.message}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  /* Participants List */
                  <div className="flex-1 overflow-y-auto">
                    {/* Participants Header */}
                    <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                      <div className="text-sm font-medium text-gray-700">
                        <span>Name</span>
                      </div>
                    </div>
                    
                    {/* Participants List */}
                    <div className="divide-y divide-gray-100">
                      {participants.map((participant) => (
                        <div key={participant.id} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${
                              participant.hasAnswered ? 'bg-green-500' : 'bg-yellow-500'
                            }`}></div>
                            <span className="text-sm text-gray-900 font-medium">{participant.name}</span>
                          </div>
                          {participant.hasAnswered && (
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              {participant.answer}
                            </span>
                          )}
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418 4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TeacherLivePoll;