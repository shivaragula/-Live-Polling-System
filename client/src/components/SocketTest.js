import React, { useState, useEffect } from 'react';
import socketService from '../services/socket';

const SocketTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('Disconnected');
  const [messages, setMessages] = useState([]);
  const [testName, setTestName] = useState('TestUser');

  const addMessage = (message) => {
    setMessages(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  useEffect(() => {
    // Connect to socket
    socketService.connect();

    // Listen for connection events
    socketService.socket?.on('connect', () => {
      setConnectionStatus('Connected');
      addMessage('✅ Connected to server: ' + socketService.socket.id);
    });

    socketService.socket?.on('disconnect', () => {
      setConnectionStatus('Disconnected');
      addMessage('❌ Disconnected from server');
    });

    socketService.socket?.on('connect_error', (error) => {
      addMessage('🚨 Connection error: ' + error.message);
    });

    // Listen for student events
    socketService.socket?.on('student-joined', (data) => {
      addMessage('📥 Student joined: ' + JSON.stringify(data));
    });

    socketService.socket?.on('new-poll', (poll) => {
      addMessage('📥 New poll received: ' + JSON.stringify(poll));
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, []);

  const testJoinAsStudent = () => {
    addMessage('📤 Testing student join with name: ' + testName);
    socketService.joinAsStudent(testName);
  };

  const testCreatePoll = () => {
    const testPoll = {
      question: "Test Question?",
      options: ["Option A", "Option B", "Option C"],
      timeLimit: 60
    };
    addMessage('📤 Testing poll creation: ' + JSON.stringify(testPoll));
    socketService.createPoll(testPoll);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Socket.io Connection Test</h1>
        
        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Connection Status</h2>
          <div className={`inline-block px-4 py-2 rounded-full text-white font-medium ${
            connectionStatus === 'Connected' ? 'bg-green-500' : 'bg-red-500'
          }`}>
            {connectionStatus}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Actions</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <input
                type="text"
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
                placeholder="Student name"
              />
              <button
                onClick={testJoinAsStudent}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Test Join as Student
              </button>
            </div>
            <button
              onClick={testCreatePoll}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Test Create Poll
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Socket Messages</h2>
          <div className="bg-gray-100 p-4 rounded max-h-96 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-gray-500">No messages yet...</p>
            ) : (
              messages.map((message, index) => (
                <div key={index} className="mb-2 font-mono text-sm">
                  {message}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocketTest;