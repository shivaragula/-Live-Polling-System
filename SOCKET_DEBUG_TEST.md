# 🔍 Socket.io Debug Test

## The Issue:
Teacher creates polls but student shows "Waiting for teacher to ask a question..."

## Debug Steps:

### Step 1: Test Socket Connection
1. Go to: `http://localhost:3000/socket-test`
2. Check if connection status shows "Connected"
3. Click "Test Join as Student" 
4. Look for messages in the log area

### Step 2: Check Server Console
Look for these messages in your server terminal:
```
🔌 User connected: [socket-id]
📥 Student join request: {name: "TestUser"}
✅ Student joined successfully: TestUser Socket ID: [socket-id]
📤 Sending student-joined response: {...}
```

### Step 3: Check Client Console
Open browser dev tools (F12) and look for:
```
🔌 Attempting to connect to Socket.io server at http://localhost:5000
✅ Connected to server: [socket-id]
📤 Emitting student-join with name: TestUser
📥 Student joined: {...}
```

### Step 4: Test Poll Creation
1. In socket test page, click "Test Create Poll"
2. Server should show:
```
📥 Create poll request: {question: "Test Question?", ...}
✅ New poll created: {...}
📤 Broadcasting new-poll to students: {...}
```

### Step 5: Real Flow Test
If socket test works, try the real flow:

**Teacher Window:**
1. Go to `http://localhost:3000`
2. "I'm a Teacher" → Continue
3. Create poll: "What's 2+2?" with options "3", "4", "5"
4. Click "Ask Question"

**Student Window:**
1. Go to `http://localhost:3000` (new tab)
2. "I'm a Student" → Continue
3. Enter name: "TestUser" → Continue
4. **Should see the math question immediately!**

## Expected Result:
If all debug steps pass, the student should receive the poll instantly!

## Common Issues:
1. **Server not running** - Check if backend is on port 5000
2. **CORS issues** - Server should allow localhost:3000
3. **Socket rooms** - Student must join 'students' room
4. **Event names** - Must match exactly between client/server

## Quick Fix:
If still not working, restart both servers and try again!