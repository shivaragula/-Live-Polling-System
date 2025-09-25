import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  connect() {
    if (!this.socket) {
      console.log('🔌 Attempting to connect to Socket.io server at http://localhost:5000');
      this.socket = io('http://localhost:5000', {
        transports: ['websocket', 'polling']
      });

      this.socket.on('connect', () => {
        console.log('✅ Connected to server:', this.socket.id);
        this.isConnected = true;
      });

      this.socket.on('disconnect', () => {
        console.log('❌ Disconnected from server');
        this.isConnected = false;
      });

      this.socket.on('connect_error', (error) => {
        console.error('🚨 Connection error:', error);
      });
    }
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Teacher methods
  joinAsTeacher() {
    if (this.socket) {
      this.socket.emit('teacher-join');
    }
  }

  createPoll(pollData) {
    if (this.socket) {
      console.log('📤 Emitting create-poll with data:', pollData);
      this.socket.emit('create-poll', pollData);
    } else {
      console.error('🚨 Socket not connected, cannot create poll');
    }
  }

  endPoll() {
    if (this.socket) {
      this.socket.emit('end-poll');
    }
  }

  kickParticipant(participantId) {
    if (this.socket) {
      this.socket.emit('kick-participant', { participantId });
    }
  }

  // Student methods
  joinAsStudent(name) {
    if (this.socket) {
      console.log('📤 Emitting student-join with name:', name);
      this.socket.emit('student-join', { name });
    } else {
      console.error('🚨 Socket not connected, cannot join as student');
    }
  }

  submitAnswer(optionId) {
    if (this.socket) {
      this.socket.emit('submit-answer', { optionId });
    }
  }

  // Event listeners
  onTeacherJoined(callback) {
    if (this.socket) {
      this.socket.on('teacher-joined', callback);
    }
  }

  onStudentJoined(callback) {
    if (this.socket) {
      this.socket.on('student-joined', callback);
    }
  }

  onNewPoll(callback) {
    if (this.socket) {
      this.socket.on('new-poll', callback);
    }
  }

  onPollCreated(callback) {
    if (this.socket) {
      this.socket.on('poll-created', callback);
    }
  }

  onVoteUpdate(callback) {
    if (this.socket) {
      this.socket.on('vote-update', callback);
    }
  }

  onPollEnded(callback) {
    if (this.socket) {
      this.socket.on('poll-ended', callback);
    }
  }

  onTimerUpdate(callback) {
    if (this.socket) {
      this.socket.on('timer-update', callback);
    }
  }

  onParticipantJoined(callback) {
    if (this.socket) {
      this.socket.on('participant-joined', callback);
    }
  }

  onParticipantLeft(callback) {
    if (this.socket) {
      this.socket.on('participant-left', callback);
    }
  }

  onKickedOut(callback) {
    if (this.socket) {
      this.socket.on('kicked-out', callback);
    }
  }

  onNameTaken(callback) {
    if (this.socket) {
      this.socket.on('name-taken', callback);
    }
  }

  onAnswerSubmitted(callback) {
    if (this.socket) {
      this.socket.on('answer-submitted', callback);
    }
  }

  // Remove listeners
  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }
}

// Create a singleton instance
const socketService = new SocketService();
export default socketService;