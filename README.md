# Live Polling System - Intervue.io SDE Intern Assignment

A real-time polling system built with React (frontend) and Express.js + Socket.io (backend) that allows teachers to create polls and students to participate in real-time.

## 🎯 Features

### Teacher Features
- ✅ Create new polls with multiple choice questions
- ✅ Set custom time limits (30, 60, 90, 120 seconds)
- ✅ Monitor live poll results in real-time
- ✅ View participant list and their answer status
- ✅ Kick out disruptive participants
- ✅ View poll history
- ✅ End polls manually or let timer expire

### Student Features
- ✅ Enter unique name per browser tab
- ✅ Join polling sessions
- ✅ Submit answers within time limit
- ✅ View results after submission
- ✅ Auto-show results after 60 seconds
- ✅ Real-time updates and notifications

### Core Features
- ✅ Real-time communication with Socket.io
- ✅ Responsive design with TailwindCSS
- ✅ Clean, modular React components
- ✅ Pixel-perfect UI matching Figma design
- ✅ Complete user flows for both roles

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd live-polling-system
```

2. **Install root dependencies**
```bash
npm install
```

3. **Install client dependencies**
```bash
cd client
npm install
cd ..
```

4. **Install server dependencies**
```bash
cd server
npm install
cd ..
```

### Running the Application

#### Option 1: Run both frontend and backend together
```bash
npm run dev
```

#### Option 2: Run separately

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend Client:**
```bash
cd client
npm start
```

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 📁 Project Structure

```
live-polling-system/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # All React components
│   │   │   ├── RoleSelection.js
│   │   │   ├── TeacherDashboard.js
│   │   │   ├── TeacherLivePoll.js
│   │   │   ├── LivePollResults.js
│   │   │   ├── PollResultsClean.js
│   │   │   ├── PollHistory.js
│   │   │   ├── StudentOnboarding.js
│   │   │   ├── StudentWaitingRoom.js
│   │   │   ├── StudentPoll.js
│   │   │   ├── StudentResults.js
│   │   │   └── KickedOut.js
│   │   ├── App.js          # Main app with routing
│   │   ├── index.js        # React entry point
│   │   └── index.css       # TailwindCSS styles
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Express.js + Socket.io Backend
│   ├── index.js           # Main server file
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🎨 UI Components

### Teacher Flow
1. **Role Selection** → Choose "I'm a Teacher"
2. **Question Creation** → Create poll with options and timer
3. **Live Poll Monitoring** → Watch real-time votes and participants
4. **Results View** → See final results with percentages
5. **Poll History** → Review past polls
6. **Participant Management** → Kick out students if needed

### Student Flow
1. **Role Selection** → Choose "I'm a Student"
2. **Name Entry** → Enter unique name
3. **Waiting Room** → Wait for teacher to start poll
4. **Active Poll** → Answer question within time limit
5. **Results View** → See results after submission
6. **Kicked Out** → Handle removal by teacher

## 🔧 Technical Stack

### Frontend
- **React 18** - UI framework
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Socket.io Client** - Real-time communication

### Backend
- **Express.js** - Web framework
- **Socket.io** - Real-time bidirectional communication
- **CORS** - Cross-origin resource sharing
- **UUID** - Unique identifier generation

## 🌐 Socket.io Events

### Teacher Events
- `teacher-join` - Teacher joins the system
- `create-poll` - Create a new poll
- `end-poll` - End current poll
- `kick-participant` - Remove a student

### Student Events
- `student-join` - Student joins with name
- `submit-answer` - Submit poll answer

### Broadcast Events
- `new-poll` - New poll created
- `vote-update` - Real-time vote updates
- `poll-ended` - Poll finished
- `timer-update` - Timer countdown
- `participant-joined/left` - Participant status changes

## 🚀 Deployment

### Frontend (Vercel)
1. Build the client: `cd client && npm run build`
2. Deploy to Vercel: Connect GitHub repo or use Vercel CLI

### Backend (Render/Heroku)
1. Push server code to GitHub
2. Connect to Render/Heroku
3. Set environment variables:
   - `PORT` (automatically set by platform)
   - Update CORS origin to production URL

### Environment Variables
```bash
# Server
PORT=5000

# Client (for production)
REACT_APP_SERVER_URL=https://your-backend-url.com
```

## 🔍 API Endpoints

- `GET /api/health` - Server health check
- `GET /api/current-poll` - Get current active poll

## 🎯 Key Features Implemented

✅ **Real-time Communication** - Instant updates across all connected clients  
✅ **Unique Name Validation** - Prevents duplicate student names  
✅ **Timer Management** - Automatic poll ending with countdown  
✅ **Participant Management** - Teachers can monitor and control participants  
✅ **Vote Tracking** - Real-time vote counting and percentage calculation  
✅ **Poll History** - Historical data storage and retrieval  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Error Handling** - Graceful handling of disconnections and errors  

## 🐛 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   - Choose 'Y' when prompted to run on another port
   - Or kill the process using port 3000

2. **Socket.io connection issues**
   - Check if backend server is running on port 5000
   - Verify CORS settings in server/index.js

3. **TailwindCSS not working**
   - Ensure postcss.config.js and tailwind.config.js are present
   - Check if @tailwind directives are in index.css

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

This is an assignment project, but suggestions and improvements are welcome!

---

**Built with ❤️ for Intervue.io SDE Intern Assignment**