import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelection from './components/RoleSelection';
import TeacherDashboard from './components/TeacherDashboard';
import LivePollResults from './components/LivePollResults';
import PollResultsClean from './components/PollResultsClean';
import PollHistory from './components/PollHistory';
import StudentOnboarding from './components/StudentOnboarding';
import StudentWaitingRoom from './components/StudentWaitingRoom';
import StudentPoll from './components/StudentPoll';
import StudentResults from './components/StudentResults';
import TeacherLivePoll from './components/TeacherLivePoll';
import KickedOut from './components/KickedOut';
import SocketTest from './components/SocketTest';
import SimpleSocketTest from './components/SimpleSocketTest';
import './index.css';

function App() {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={<RoleSelection onRoleSelect={setSelectedRole} />} 
          />
          <Route 
            path="/teacher" 
            element={<TeacherDashboard />} 
          />
          <Route 
            path="/poll-results" 
            element={<LivePollResults />} 
          />
          <Route 
            path="/results-clean" 
            element={<PollResultsClean />} 
          />
          <Route 
            path="/poll-history" 
            element={<PollHistory />} 
          />
          <Route 
            path="/teacher-live-poll" 
            element={<TeacherLivePoll />} 
          />
          <Route 
            path="/student" 
            element={<StudentOnboarding />} 
          />
          <Route 
            path="/student-dashboard" 
            element={<StudentWaitingRoom />} 
          />
          <Route 
            path="/student-poll" 
            element={<StudentPoll />} 
          />
          <Route 
            path="/student-results" 
            element={<StudentResults />} 
          />
          <Route 
            path="/kicked-out" 
            element={<KickedOut />} 
          />
          <Route 
            path="/socket-test" 
            element={<SocketTest />} 
          />
          <Route 
            path="/simple-test" 
            element={<SimpleSocketTest />} 
          />
          {/* Additional routes will be added as we build more screens */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;