# 🔍 Socket.io Connection Debug

## Issue: Student not receiving polls from teacher

### Current Problem:
- Teacher creates poll ✅
- Student shows "Waiting for teacher to ask a question" ❌
- Socket.io connection not working properly

### Debug Steps:

#### 1. Check Browser Console
**Student Window:**
1. Open browser dev tools (F12)
2. Go to Console tab
3. Look for these messages:
   - "StudentPoll component mounted, connecting to socket..."
   - "Connected to server: [socket-id]"
   - "Student name from localStorage: [name]"
   - "Joining as student: [name]"
   - "Student joined successfully: [data]"

**Teacher Window:**
1. Open browser dev tools (F12)
2. Go to Console tab
3. Look for:
   - "Connected to server: [socket-id]"
   - "Creating poll: [poll-data]"
   - "Poll created successfully: [poll]"

#### 2. Check Network Tab
1. Go to Network tab in dev tools
2. Look for Socket.io connections:
   - `socket.io/?EIO=4&transport=polling`
   - `socket.io/?EIO=4&transport=websocket`

#### 3. Manual Test Steps:
1. **Restart both servers** (important!)
2. **Teacher Window**: 
   - Go to http://localhost:3000
   - "I'm a Teacher" → Continue
   - Create simple poll: "Test?" with options "Yes", "No"
   - Click "Ask Question"
3. **Student Window**:
   - Go to http://localhost:3000 (new tab)
   - "I'm a Student" → Continue  
   - Enter name: "TestStudent" → Continue
   - **Should immediately see the "Test?" question**

### Expected Console Output:

**Student Console:**
```
StudentPoll component mounted, connecting to socket...
Connected to server: abc123
Student name from localStorage: TestStudent
Joining as student: TestStudent
Student joined successfully: {participant: {...}, currentPoll: {...}}
Received new poll: {question: "Test?", options: ["Yes", "No"], ...}
```

**Teacher Console:**
```
Connected to server: def456
Creating poll: {question: "Test?", options: ["Yes", "No"], ...}
Poll created successfully: {id: "...", question: "Test?", ...}
```

### If Still Not Working:
1. Check if both servers are running on correct ports
2. Verify no firewall blocking localhost connections
3. Try different browser or incognito mode
4. Check for JavaScript errors in console