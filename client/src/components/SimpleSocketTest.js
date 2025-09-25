import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const SimpleSocketTest = () => {
  const [status, setStatus] = useState('Not Connected');
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);

  const addMessage = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setMessages(prev => [...prev, `${timestamp}: ${msg}`]);
  };

  useEffect(() => {
    // Create socket connection
    const newSocket = io('http://localhost:5000', {
      transports: ['websocket', 'polling']
    });

    newSocket.on('connect', () => {
      setStatus('Connected');
      addMessage('✅ Connected to server: ' + newSocket.id);
    });

    newSocket.on('disconnect', () => {
      setStatus('Disconnected');
      addMessage('❌ Disconnected from server');
    });

    newSocket.on('connect_error', (error) => {
      setStatus('Connection Error');
      addMessage('🚨 Connection error: ' + error.message);
    });

    // Listen for student events
    newSocket.on('student-joined', (data) => {
      addMessage('📥 Student joined response: ' + JSON.stringify(data));
    });

    newSocket.on('new-poll', (poll) => {
      addMessage('📥 New poll received: ' + JSON.stringify(poll));
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  const testJoinStudent = () => {
    if (socket) {
      addMessage('📤 Sending student-join with name: TestUser');
      socket.emit('student-join', { name: 'TestUser' });
    }
  };

  const testCreatePoll = () => {
    if (socket) {
      const testPoll = {
        question: "Test Question from Simple Test?",
        options: ["Yes", "No", "Maybe"],
        timeLimit: 60
      };
      addMessage('📤 Sending create-poll: ' + JSON.stringify(testPoll));
      socket.emit('create-poll', testPoll);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Simple Socket.io Test</h1>
        
        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Connection Status</h2>
          <div className={`inline-block px-4 py-2 rounded-full text-white font-medium ${
            status === 'Connected' ? 'bg-green-500' : 
            status === 'Not Connected' ? 'bg-gray-500' : 'bg-red-500'
          }`}>
            {status}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Actions</h2>
          <div className="space-x-4">
            <button
              onClick={testJoinStudent}
              disabled={status !== 'Connected'}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300"
            >
              Test Join as Student
            </button>
            <button
              onClick={testCreatePoll}
              disabled={status !== 'Connected'}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-300"
            >
              Test Create Poll
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Messages</h2>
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

export default SimpleSocketTest;