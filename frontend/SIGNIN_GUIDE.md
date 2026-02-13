# 🔐 Sign In System - How to Use

## Overview
The **Sign In system is now fully functional** with a mock authentication backend. You can test the user profile and registration features without needing a real backend server.

---

## 🚀 Quick Start

### 1. **Click "Sign In" Button**
- Go to home page: **http://localhost:3000**
- Look at the **User Profile sidebar** (right side, on desktop)
- Click the **"Sign In"** button

### 2. **You'll be Redirected to Login Page**
- URL: **http://localhost:3000/login**
- A login form will appear

### 3. **Two Ways to Login**

#### Option A: Use Demo Credentials
```
Email:    demo@example.com
Password: demo123
```

#### Option B: Use Test Credentials
```
Email:    john@example.com
Password: password123
```

#### Option C: Click "Use Demo Credentials" Button
- Automatically fills the form with demo account data
- Just click "Sign In"

---

## 📝 What Happens After Login

### Step 1: Form Validation
- ✅ Email must be valid
- ✅ Password must be at least 6 characters
- ❌ Shows errors if validation fails

### Step 2: Authentication
- Checks if user exists in mock database
- Verifies password
- Shows success message: **"✅ Login successful! Redirecting..."**

### Step 3: Data Saved
- User email saved to localStorage
- User ID saved to localStorage
- User name saved to localStorage

### Step 4: Redirect to Home
- Automatically goes back to **http://localhost:3000**
- Page refreshes to load user profile
- **User Profile Sidebar changes**:
  - ✅ Shows user info instead of login prompt
  - ✅ Displays: Name, Email, Phone, Workplace
  - ✅ Shows "Logout" button

---

## 🎯 What You Can Do Now

### After Logging In:
1. **See Your Profile**
   - User Profile sidebar shows your information
   - Shows "✓ Logged In" status

2. **Register for Workshops**
   - Click "Register Now" button on any workshop
   - Form auto-fills with your name, email, phone
   - Complete registration

3. **Cancel Registrations**
   - Click "Cancel Registration" on registered workshops
   - Confirm the cancellation
   - Successfully removed

4. **Logout**
   - Click "Log Out" button in User Profile sidebar
   - Returns to login prompt
   - All data cleared from localStorage

---

## 📊 Mock User Database

Two pre-loaded users are available for testing:

### User 1: Demo Account
```json
{
  "id": 1,
  "name": "Demo User",
  "email": "demo@example.com",
  "phone": "+1-555-0000",
  "workplace": "Demo News Agency",
  "password": "demo123",
  "registeredWorkshops": [1, 3]
}
```
**Pre-registered for workshops #1 and #3**

### User 2: John's Account
```json
{
  "id": 2,
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1-555-1234",
  "workplace": "New York Times",
  "password": "password123",
  "registeredWorkshops": [2]
}
```
**Pre-registered for workshop #2**

---

## 🔄 How the System Works

### Frontend (React)
```
[Login Page]
    ↓
[Mock Auth Service] (in-memory database)
    ↓
[localStorage] (stores user data)
    ↓
[Home Page + User Profile Sidebar]
```

### Data Flow
```
Login Form
    ↓
mockLogin(email, password)
    ↓
Check mock database
    ↓
Store in localStorage
    ↓
Redirect to home
    ↓
fetchUserProfile() reads localStorage
    ↓
Display in sidebar
```

---

## 💾 Where Data is Stored

### Frontend (Browser Storage)
```javascript
localStorage.setItem("userEmail", "demo@example.com");
localStorage.setItem("userId", "1");
localStorage.setItem("userName", "Demo User");
```

### Mock Database (In-Memory)
```javascript
// file: utils/mockAuth.js
const MOCK_USERS = {
  "demo@example.com": {
    id: 1,
    name: "Demo User",
    email: "demo@example.com",
    // ... more user data
  }
};
```

---

## 🔌 Ready for Real Backend

The system is **designed to easily switch to a real backend**:

### Current (Mock)
```javascript
const result = await mockLogin(email, password);
```

### With Backend
```javascript
const response = await fetch("/api/auth/login", {
  method: "POST",
  body: JSON.stringify({ email, password })
});
const result = await response.json();
```

**Just update one function!** The rest of the code remains the same.

---

## ⚙️ Technical Details

### Files Created
1. **app/login/page.tsx** - Login page component
2. **utils/mockAuth.js** - Mock authentication service

### Files Updated
1. **services/api.js** - Added fallback to mock auth
2. **app/page.tsx** - Imports and state management
3. **app/components/UserProfileSidebar.jsx** - No changes needed

### Dependencies
- ✅ Next.js 16+ (already installed)
- ✅ React 19+ (already installed)
- ✅ No external auth libraries needed

---

## 🧪 Testing Scenarios

### Scenario 1: First Time User
1. Visit http://localhost:3000
2. See "Sign In" prompt in User Profile sidebar
3. Click "Sign In"
4. Enter demo@example.com / demo123
5. See profile info in sidebar
6. ✅ Can now register for workshops

### Scenario 2: Already Logged In
1. Login with demo account
2. Refresh page
3. Profile still shows (data from localStorage)
4. ✅ Persistent across page reloads

### Scenario 3: Logout and Re-login
1. Click "Log Out"
2. See login prompt again
3. Login with different user (john@example.com)
4. See John's profile instead
5. ✅ Multiple users supported

### Scenario 4: Invalid Credentials
1. Try to login with wrong password
2. See error: "❌ Invalid password"
3. Form stays open for retry
4. ✅ Error handling works

---

## 📱 Features Enabled

Once logged in, the following features work:

- ✅ **User Profile Sidebar**
  - Shows your info
  - One-click logout

- ✅ **Workshop Registration**
  - Pre-fills your data
  - Tracks registered workshops
  - Shows status badge

- ✅ **Workshop Cancellation**
  - Cancel any registration
  - Real-time UI updates

- ✅ **Notifications**
  - Login success
  - Registration success
  - Logout success
  - Error messages

---

## 🔐 Security Note

**This is a DEMO/DEVELOPMENT system:**
- ⚠️ Passwords stored in-memory (for demo only)
- ⚠️ No encryption
- ⚠️ No secure session management
- ⚠️ localStorage tokens not signed

**For production:**
- ✅ Use real backend API with Express.js
- ✅ Hash passwords with bcrypt
- ✅ Use secure JWT tokens
- ✅ Implement HTTPS
- ✅ Use httpOnly cookies

---

## 🚀 Next Steps

### To Connect a Real Backend:
1. Create Express.js server on port 5000
2. Implement `/api/auth/login` endpoint
3. Update `services/api.js` to call real API
4. Remove dependency on `mockAuth.js`

### Backend Endpoints Needed:
```
POST /api/auth/login          → Login user
POST /api/auth/register       → Register new user
POST /api/user/logout         → Logout user
GET  /api/user/profile        → Get user info
POST /api/register            → Register for workshop
POST /api/cancel              → Cancel workshop
```

---

## ✅ Checklist

Before you proceed, verify these work:

- [ ] Visit http://localhost:3000
- [ ] See "Sign In" button in User Profile sidebar
- [ ] Click it and go to /login
- [ ] Login with demo@example.com / demo123
- [ ] See profile info in sidebar
- [ ] Can register for a workshop
- [ ] Can logout
- [ ] Can login again with different account
- [ ] Notifications show for all actions

**If all ✅ pass, the sign-in system is working!**

---

## 🆘 Troubleshooting

### "Sign In button doesn't work"
- [ ] Check browser console for errors (F12)
- [ ] Verify /login page loads (http://localhost:3000/login)
- [ ] Check if mockAuth.js file exists

### "Login page shows 404"
- [ ] Ensure dev server is running: `npm run dev`
- [ ] Check if app/login/page.tsx exists
- [ ] Try refreshing the page

### "Profile doesn't show after login"
- [ ] Check browser's localStorage (F12 → Application → localStorage)
- [ ] Verify userEmail is stored
- [ ] Try refreshing the page

### "Can't register for workshops"
- [ ] Make sure you're logged in
- [ ] Check User Profile sidebar shows your name
- [ ] Try clicking "Register Now" button

---

## 📞 Support

For issues:
1. Check browser console (F12) for error messages
2. Check localStorage values (F12 → Application)
3. Verify mock auth file exists at `utils/mockAuth.js`
4. Try clearing browser cache and localStorage
5. Restart dev server: `npm run dev`

---

**Enjoy testing the complete sign-in and user profile system! 🎉**
