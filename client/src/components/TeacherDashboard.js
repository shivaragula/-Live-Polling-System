import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import socketService from '../services/socket';

const TeacherDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Connect to Socket.io and join as teacher
    socketService.connect();
    socketService.joinAsTeacher();

    // Listen for poll created confirmation
    socketService.onPollCreated((poll) => {
      console.log('Poll created successfully:', poll);
      navigate('/teacher-live-poll');
    });

    return () => {
      socketService.removeAllListeners();
    };
  }, [navigate]);
  const [question, setQuestion] = useState('');
  const [timeLimit, setTimeLimit] = useState(60);
  const [options, setOptions] = useState([
    { id: 1, text: '', isCorrect: true },
    { id: 2, text: '', isCorrect: false }
  ]);
  const [characterCount, setCharacterCount] = useState(0);

  const handleQuestionChange = (e) => {
    const text = e.target.value;
    setQuestion(text);
    setCharacterCount(text.length);
  };

  const handleOptionChange = (id, text) => {
    setOptions(options.map(option => 
      option.id === id ? { ...option, text } : option
    ));
  };

  const handleCorrectAnswerChange = (id) => {
    setOptions(options.map(option => 
      option.id === id 
        ? { ...option, isCorrect: !option.isCorrect }
        : option
    ));
  };

  const addNewOption = () => {
    const newId = Math.max(...options.map(o => o.id)) + 1;
    setOptions([...options, { id: newId, text: '', isCorrect: false }]);
  };

  const handleAskQuestion = () => {
    // Validate form before submitting
    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    if (options.length < 2) {
      alert('Please add at least 2 options');
      return;
    }

    // Check if all options have text
    const emptyOptions = options.filter(option => !option.text.trim());
    if (emptyOptions.length > 0) {
      alert('Please fill in all option texts');
      return;
    }

    // Check if at least one correct answer is selected
    const hasCorrectAnswer = options.some(option => option.isCorrect);
    if (!hasCorrectAnswer) {
      alert('Please select at least one correct answer');
      return;
    }

    // Create poll data and send via Socket.io
    const pollData = {
      question: question.trim(),
      timeLimit,
      options: options.map(option => option.text.trim()), // Simple array of strings
      correctAnswers: options.filter(option => option.isCorrect).map((option, index) => 
        options.findIndex(o => o.id === option.id)
      ),
      createdAt: new Date().toISOString()
    };

    console.log('Creating poll:', pollData);
    
    // Send poll to server via Socket.io
    socketService.createPoll(pollData);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-2 mb-6">
            <span className="text-lg">⚡</span>
            Intervue Poll
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Let's Get Started
          </h1>
          <p className="text-gray-600">
            You'll have the ability to create and manage polls, ask questions, and monitor your students' responses in real-time.
          </p>
        </div>

        {/* Question Input Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex justify-between items-center mb-4">
            <label className="text-lg font-semibold text-gray-900">
              Enter your question
            </label>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">{timeLimit} seconds</span>
              <select 
                value={timeLimit}
                onChange={(e) => setTimeLimit(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value={30}>30 seconds</option>
                <option value={60}>60 seconds</option>
                <option value={90}>90 seconds</option>
                <option value={120}>120 seconds</option>
              </select>
            </div>
          </div>

          <div className="relative">
            <textarea
              value={question}
              onChange={handleQuestionChange}
              placeholder="Enter your question here..."
              className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900"
            />
            <div className="absolute bottom-4 right-4 text-sm text-gray-400">
              {characterCount}/100
            </div>
          </div>
        </div>

        {/* Options and Correct Answers Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Edit Options */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Edit Options
              </h3>
              
              <div className="space-y-3">
                {options.map((option, index) => (
                  <div key={option.id} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <input
                      type="text"
                      value={option.text}
                      onChange={(e) => handleOptionChange(option.id, e.target.value)}
                      className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    />
                  </div>
                ))}
                
                <button
                  onClick={addNewOption}
                  className="flex items-center gap-2 text-primary font-medium mt-4 px-4 py-2 border border-primary rounded-xl hover:bg-primary/5 transition-colors"
                >
                  <span className="text-lg">+</span>
                  Add More option
                </button>
              </div>
            </div>

            {/* Is It Correct */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Is It Correct?
              </h3>
              
              <div className="space-y-4">
                {options.map((option, index) => (
                  <div key={option.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="text-gray-700">{option.text || 'Option ' + (index + 1)}</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`correct-${option.id}`}
                          checked={option.isCorrect}
                          onChange={() => handleCorrectAnswerChange(option.id)}
                          className="w-4 h-4 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-600">Yes</span>
                      </label>
                      
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`correct-${option.id}`}
                          checked={!option.isCorrect}
                          onChange={() => handleCorrectAnswerChange(option.id)}
                          className="w-4 h-4 text-gray-400 focus:ring-gray-400"
                        />
                        <span className="text-sm text-gray-600">No</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ask Question Button */}
          <div className="flex justify-end mt-8">
            <button
              onClick={handleAskQuestion}
              className="bg-primary hover:bg-primary-hover text-white font-medium py-3 px-8 rounded-full transition-colors"
            >
              Ask Question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;