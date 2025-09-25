const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
let currentPoll = null;
let participants = new Map();
let pollHistory = [];
let votes = new Map();

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.get('/api/current-poll', (req, res) => {
  res.json({ poll: currentPoll, participants: Array.from(participants.values()) });
});

app.post('/api/reset', (req, res) => {
  // Clear all participants and polls
  participants.clear();
  currentPoll = null;
  votes.clear();
  pollHistory = [];
  console.log('🔄 System reset - all participants and polls cleared');
  res.json({ status: 'System reset successfully' });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('🔌 User connected:', socket.id);

  // Teacher joins
  socket.on('teacher-join', () => {
    socket.join('teachers');
    socket.emit('teacher-joined', { 
      currentPoll, 
      participants: Array.from(participants.values()),
      pollHistory 
    });
  });

  // Student joins
  socket.on('student-join', (data) => {
    console.log('📥 Student join request:', data);
    const { name } = data;
    
    // Check if name already exists (but allow reconnection with same socket ID)
    const existingParticipant = Array.from(participants.values()).find(p => p.name === name && p.id !== socket.id);
    if (existingParticipant) {
      console.log('❌ Name already taken:', name);
      socket.emit('name-taken', { message: 'Name already taken' });
      return;
    }

    // Remove any existing participant with this socket ID
    participants.delete(socket.id);

    const participant = {
      id: socket.id,
      name,
      joinedAt: new Date().toISOString(),
      hasAnswered: false,
      answer: null
    };

    participants.set(socket.id, participant);
    socket.join('students');
    console.log('✅ Student joined successfully:', name, 'Socket ID:', socket.id);
    
    // Notify all teachers about new participant
    io.to('teachers').emit('participant-joined', participant);
    
    // Send current poll to student if active
    const responseData = { 
      participant, 
      currentPoll: currentPoll && currentPoll.isActive ? currentPoll : null 
    };
    console.log('📤 Sending student-joined response:', responseData);
    socket.emit('student-joined', responseData);
  });

  // Teacher creates new poll
  socket.on('create-poll', (pollData) => {
    console.log('📥 Create poll request:', pollData);
    
    // End any existing active poll first
    if (currentPoll && currentPoll.isActive) {
      currentPoll.isActive = false;
      currentPoll.endedAt = new Date().toISOString();
      pollHistory.push({ ...currentPoll });
      console.log('🔄 Ended previous poll');
    }

    const poll = {
      id: uuidv4(),
      ...pollData,
      createdAt: new Date().toISOString(),
      isActive: true,
      votes: {},
      timeLeft: pollData.timeLimit || 60
    };

    currentPoll = poll;
    votes.clear();
    console.log('✅ New poll created:', poll);
    
    // Reset all participants' answer status
    participants.forEach(participant => {
      participant.hasAnswered = false;
      participant.answer = null;
    });

    // Clear any existing poll state first
    console.log('📤 Broadcasting clear-poll to all clients');
    io.emit('clear-poll');
    
    // Notify all students about new poll
    console.log('📤 Broadcasting new-poll to students:', poll);
    io.to('students').emit('new-poll', poll);
    console.log('📤 Broadcasting poll-created to teachers');
    io.to('teachers').emit('poll-created', poll);

    // Start poll timer
    startPollTimer(poll.timeLeft);
  });

  // Student submits answer
  socket.on('submit-answer', (data) => {
    const { optionId } = data;
    const participant = participants.get(socket.id);
    
    if (!participant || !currentPoll || !currentPoll.isActive) {
      return;
    }

    // Record the vote
    participant.hasAnswered = true;
    participant.answer = optionId;
    
    if (!votes.has(optionId)) {
      votes.set(optionId, 0);
    }
    votes.set(optionId, votes.get(optionId) + 1);

    // Update poll with current votes
    currentPoll.votes = Object.fromEntries(votes);

    // Notify teachers about updated results
    io.to('teachers').emit('vote-update', {
      poll: currentPoll,
      participant,
      votes: Object.fromEntries(votes)
    });

    // Send confirmation to student
    socket.emit('answer-submitted', { success: true });
  });

  // Teacher ends poll
  socket.on('end-poll', () => {
    if (currentPoll) {
      currentPoll.isActive = false;
      currentPoll.endedAt = new Date().toISOString();
      
      // Add to history
      pollHistory.push({ ...currentPoll });
      
      // Send results to everyone
      const results = {
        poll: currentPoll,
        votes: Object.fromEntries(votes),
        participants: Array.from(participants.values())
      };
      
      io.emit('poll-ended', results);
    }
  });

  // Teacher kicks out student
  socket.on('kick-participant', (data) => {
    const { participantId } = data;
    const participant = participants.get(participantId);
    
    if (participant) {
      // Remove from participants
      participants.delete(participantId);
      
      // Notify the kicked participant
      io.to(participantId).emit('kicked-out');
      
      // Notify teachers
      io.to('teachers').emit('participant-removed', { participantId, participant });
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    const participant = participants.get(socket.id);
    if (participant) {
      participants.delete(socket.id);
      io.to('teachers').emit('participant-left', { participantId: socket.id, participant });
    }
  });
});

// Poll timer function
function startPollTimer(duration) {
  let timeLeft = duration;
  
  const timer = setInterval(() => {
    timeLeft--;
    
    if (currentPoll) {
      currentPoll.timeLeft = timeLeft;
      io.emit('timer-update', { timeLeft });
    }
    
    if (timeLeft <= 0) {
      clearInterval(timer);
      if (currentPoll && currentPoll.isActive) {
        // Auto-end poll when timer reaches 0
        currentPoll.isActive = false;
        currentPoll.endedAt = new Date().toISOString();
        pollHistory.push({ ...currentPoll });
        
        const results = {
          poll: currentPoll,
          votes: Object.fromEntries(votes),
          participants: Array.from(participants.values())
        };
        
        io.emit('poll-ended', results);
      }
    }
  }, 1000);
}

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});