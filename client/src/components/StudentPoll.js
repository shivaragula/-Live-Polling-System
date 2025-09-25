import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socket';

const StudentPoll = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [pollData, setPollData] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');
  const navigate = useNavigate();

  // Connect to socket and listen for polls
  useEffect(() => {
    console.log('🚀 StudentPoll component mounted, connecting to socket...');
    
    const initializeSocket = async () => {
      // Connect to socket
      socketService.connect();
      
      // Wait a bit for connection to establish
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get student name and join as student
      const studentName = localStorage.getItem('studentName');
      console.log('📝 Student name from localStorage:', studentName);
      
      if (!studentName) {
        console.error('❌ No student name found, redirecting to student setup');
        navigate('/student');
        return;
      }

      console.log('🔗 Joining as student:', studentName);
      socketService.joinAsStudent(studentName);

      // Set up event listeners
      setupSocketListeners();
    };

    const setupSocketListeners = () => {
      // Listen for connection events
      socketService.socket?.on('connect', () => {
        console.log('✅ Socket connected');
        setConnectionStatus('Connected');
      });

      socketService.socket?.on('disconnect', () => {
        console.log('❌ Socket disconnected');
        setConnectionStatus('Disconnected');
      });

      socketService.socket?.on('connect_error', (error) => {
        console.error('🚨 Socket connection error:', error);
        setConnectionStatus('Connection Error');
      });

      // Listen for student joined confirmation
      socketService.socket?.on('student-joined', (data) => {
        console.log('✅ Student joined successfully:', data);
        setConnectionStatus('Joined as Student');
        if (data.currentPoll && data.currentPoll.isActive) {
          console.log('📥 Received current active poll:', data.currentPoll);
          setPollData(data.currentPoll);
          setTimeLeft(data.currentPoll.timeLeft || 60);
          setSelectedOption(null);
          setHasSubmitted(false);
        } else {
          console.log('ℹ️ No active poll currently');
        }
      });

      // Listen for poll clearing
      socketService.socket?.on('clear-poll', () => {
        console.log('🧹 Clearing previous poll');
        setPollData(null);
        setSelectedOption(null);
        setHasSubmitted(false);
        setTimeLeft(0);
      });

      // Listen for new polls
      socketService.onNewPoll((poll) => {
        console.log('📥 Received new poll:', poll);
        setPollData(poll);
        setTimeLeft(poll.timeLeft || 60);
        setSelectedOption(null);
        setHasSubmitted(false);
      });

      // Listen for timer updates
      socketService.onTimerUpdate((data) => {
        setTimeLeft(data.timeLeft);
      });

      // Listen for poll ended
      socketService.onPollEnded((results) => {
        console.log('🏁 Poll ended, showing results');
        localStorage.setItem('pollResults', JSON.stringify(results));
        navigate('/student-results');
      });

      // Listen for being kicked out
      socketService.onKickedOut(() => {
        console.log('👢 Kicked out by teacher');
        navigate('/kicked-out');
      });

      // Listen for name taken
      socketService.onNameTaken(() => {
        console.log('❌ Name already taken');
        // Generate a unique name by adding timestamp
        const originalName = localStorage.getItem('studentName');
        const uniqueName = `${originalName}_${Date.now().toString().slice(-4)}`;
        localStorage.setItem('studentName', uniqueName);
        console.log('🔄 Retrying with unique name:', uniqueName);
        socketService.joinAsStudent(uniqueName);
      });
    };

    initializeSocket();

    return () => {
      console.log('🧹 Cleaning up socket listeners');
      socketService.removeAllListeners();
    };
  }, [navigate]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !hasSubmitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !hasSubmitted) {
      // Auto-submit when time runs out
      handleSubmit();
    }
  }, [timeLeft, hasSubmitted]);

  const handleOptionSelect = (optionId) => {
    if (!hasSubmitted) {
      setSelectedOption(optionId);
    }
  };

  const handleSubmit = () => {
    console.log('🔘 Submit button clicked');
    console.log('📊 Current state:', { hasSubmitted, selectedOption, pollData: !!pollData });
    
    if (hasSubmitted) {
      console.log('❌ Already submitted, ignoring');
      return;
    }
    
    if (selectedOption === null || selectedOption === undefined) {
      console.log('❌ No option selected');
      alert('Please select an option before submitting');
      return;
    }
    
    console.log('✅ Submitting answer:', selectedOption);
    setHasSubmitted(true);
    
    // Submit answer via Socket.io
    socketService.submitAnswer(selectedOption);
    console.log('📤 Answer sent to server:', selectedOption);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Connection Status */}
        <div className="mb-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
            connectionStatus === 'Connected' || connectionStatus === 'Joined as Student' 
              ? 'bg-green-100 text-green-800' 
              : connectionStatus === 'Connecting...' 
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'Connected' || connectionStatus === 'Joined as Student' 
                ? 'bg-green-500' 
                : connectionStatus === 'Connecting...' 
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}></div>
            {connectionStatus}
          </div>
        </div>

        {/* Question Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Question {pollData?.questionNumber || 1}
          </h2>
          <div className="flex items-center gap-2 text-red-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Question Card */}
        {pollData ? (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
            {/* Question Header */}
            <div className="bg-gray-800 text-white p-4">
              <p className="text-lg font-medium">{pollData.question}</p>
            </div>

            {/* Answer Options */}
            <div className="p-6 space-y-3">
              {pollData.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={hasSubmitted}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  selectedOption === index
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                } ${hasSubmitted ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
              >
                {/* Option Letter */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium flex-shrink-0 ${
                  selectedOption === index ? 'bg-primary' : 'bg-gray-400'
                }`}>
                  {String.fromCharCode(65 + index)}
                </div>
                
                {/* Option Text */}
                <span className="font-medium text-gray-900">{option}</span>
              </button>
            ))}
          </div>
        </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="text-gray-500 mb-4">
              <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-lg font-medium">Waiting for teacher to ask a question...</p>
              <p className="text-sm mt-2">You'll see the question here when it's ready!</p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        {pollData && (
          <div className="flex flex-col items-center">
            {/* Debug info */}
            <div className="mb-2 text-sm text-gray-500">
              Selected: {selectedOption !== null ? `Option ${String.fromCharCode(65 + selectedOption)}` : 'None'}
            </div>
            
            <button
              onClick={handleSubmit}
              disabled={hasSubmitted || selectedOption === null}
              className={`font-medium py-3 px-8 rounded-full transition-all ${
                hasSubmitted
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : selectedOption !== null
                  ? 'bg-primary hover:bg-primary-hover text-white cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {hasSubmitted ? 'Submitted!' : 'Submit'}
            </button>
          </div>
        )}

        {/* Submission Status */}
        {hasSubmitted && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">Answer submitted successfully!</span>
            </div>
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

export default StudentPoll;