# Frontend Integration Guide

## Overview
This frontend has been fully updated to connect with your Express.js backend for the Journalism Workshop Booking system. All components now fetch dynamic data from the API, handle registration/cancellation, and provide real-time feedback to users.

## Project Structure

```
frontend/
├── app/
│   ├── components/
│   │   ├── WorkshopCard.jsx          # Workshop card with Register/Cancel functionality
│   │   ├── RegisterModal.jsx         # Registration form with validation
│   │   └── Notification.jsx          # Success/Error notifications
│   ├── page.tsx                      # Main page - fetches and displays workshops
│   └── ...
├── services/
│   └── api.js                        # API service layer for backend calls
├── .env.local                        # Environment configuration
└── package.json                      # Dependencies
```

## Configuration

### 1. Set Backend API URL
Edit `.env.local` to point to your Express.js backend:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production, update to your deployed backend URL:
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

## API Integration

### Services (`services/api.js`)

#### fetchWorkshops()
- **Endpoint:** `GET /api/workshops`
- **Returns:** Array of workshop objects
- **Usage:**
```javascript
const workshops = await fetchWorkshops();
```

#### registerWorkshop(userData)
- **Endpoint:** `POST /api/register`
- **Parameters:** 
  - `name` (string): User's full name
  - `email` (string): User's email
  - `phone` (string): User's phone number
  - `workPlace` (string): User's workplace
  - `workshopId` (number): ID of workshop to register for
- **Usage:**
```javascript
const result = await registerWorkshop({
  name: "John Doe",
  email: "john@example.com",
  phone: "123-456-7890",
  workPlace: "News Corp",
  workshopId: 1
});
```

#### cancelWorkshop(userData)
- **Endpoint:** `POST /api/cancel`
- **Parameters:**
  - `email` (string): User's email
  - `workshopId` (number): ID of workshop to cancel
- **Usage:**
```javascript
const result = await cancelWorkshop({
  email: "john@example.com",
  workshopId: 1
});
```

## Component Updates

### WorkshopCard.jsx
**Features:**
- Displays workshop details (title, date, time, trainer, description)
- Shows "Register Now" button for unregistered users
- Shows "Cancel Registration" button for registered users
- Registration status badge
- Smooth hover effects

**Props:**
- `workshop` (object): Workshop data
- `isRegistered` (boolean): Whether user is registered
- `onRegistrationSuccess` (function): Callback after successful registration
- `onCancellationSuccess` (function): Callback after successful cancellation
- `onError` (function): Error handler callback

### RegisterModal.jsx
**Features:**
- Form validation (name, email, phone, workplace)
- Detailed error messages
- Loading state during submission
- Saves user email to localStorage
- API integration for registration

**Props:**
- `workshop` (object): Workshop being registered for
- `onClose` (function): Close modal callback
- `onRegistrationSuccess` (function): Success callback
- `onError` (function): Error handler callback

### Notification.jsx
**Features:**
- Auto-dismissing notifications
- Multiple types: success, error, info, warning
- Customizable duration
- Smooth animations

**Props:**
- `message` (string): Notification message
- `type` (string): 'success', 'error', 'info', or 'warning'
- `duration` (number): Auto-dismiss time in milliseconds (default: 3000)
- `onClose` (function): Callback when notification closes

### page.tsx (Home)
**Features:**
- Fetches workshops on mount
- Manages registration state
- Displays loading spinner
- Error handling with fallback data
- Responsive grid layout
- Notification management

**State Management:**
- `workshops`: Array of workshop objects
- `registeredWorkshops`: Set of registered workshop IDs
- `loading`: Loading state
- `notification`: Current notification object

## Form Validation

The registration form validates:

1. **Name**
   - Required
   - Minimum 2 characters

2. **Email**
   - Required
   - Valid email format

3. **Phone**
   - Required
   - Minimum 10 characters with valid phone format

4. **Workplace**
   - Required
   - Non-empty value

All validation errors are displayed inline below the fields.

## Error Handling

The frontend includes comprehensive error handling:

1. **API Errors**: User-friendly messages from backend API
2. **Network Errors**: Connection failure handling
3. **Validation Errors**: Form field validation with inline feedback
4. **Loading States**: Disabled buttons during submission

## User Experience Features

1. **Notifications**
   - Success notifications after registration/cancellation
   - Error notifications with clear messages
   - Auto-dismiss after 3 seconds

2. **Loading States**
   - Loading spinner on page load
   - Disabled buttons during submission
   - "Registering..." text during submission

3. **Registration Status**
   - Badge showing "✓ Registered" status
   - Dynamic button state (Register/Cancel)
   - Confirmation dialog before cancellation

4. **Responsive Design**
   - Mobile-first approach
   - Grid layout adjusts to screen size
   - Touch-friendly buttons

## Running the Frontend

1. **Install dependencies:**
```bash
npm install
```

2. **Set environment variables:**
   - Create/update `.env.local` with your backend API URL

3. **Start development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
npm start
```

The frontend will run on `http://localhost:3000`

## Expected Backend API Responses

### GET /api/workshops
```json
[
  {
    "id": 1,
    "title": "Investigative Journalism",
    "date": "2026-02-10",
    "time": "10:00 AM",
    "trainer": "Senior Journalist",
    "image": "https://via.placeholder.com/300",
    "description": "Learn advanced techniques..."
  },
  ...
]
```

### POST /api/register
**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "workPlace": "News Corp",
  "workshopId": 1,
  "workshopTitle": "Investigative Journalism"
}
```

**Success Response (200):**
```json
{
  "message": "Registration successful",
  "registrationId": "123abc",
  "data": { ... }
}
```

**Error Response (400/500):**
```json
{
  "message": "Error message describing the issue"
}
```

### POST /api/cancel
**Request:**
```json
{
  "email": "john@example.com",
  "workshopId": 1
}
```

**Success Response (200):**
```json
{
  "message": "Registration cancelled successfully"
}
```

## Troubleshooting

### "Failed to load workshops"
- Check if backend is running on `http://localhost:5000`
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check backend logs for errors

### Registration form not submitting
- Check browser console for validation errors
- Verify form data is valid
- Check backend API endpoint is working

### Notifications not showing
- Clear browser cache
- Check browser console for JS errors
- Verify Notification component is imported

### User email not persisting
- Check browser localStorage is enabled
- Verify `localStorage.setItem()` is called

## Next Steps

1. **Connect to real backend:**
   - Ensure Express.js backend is running
   - Update `.env.local` with correct API URL

2. **Test workflows:**
   - Fetch workshops from backend
   - Register for a workshop
   - Cancel registration
   - Verify data updates in real-time

3. **Customize styling:**
   - Modify Tailwind classes in components
   - Update colors, spacing, fonts as needed

4. **Add additional features:**
   - User profile page
   - Workshop search/filter
   - User registration history
   - Email confirmations

## Support

For issues or questions, check:
1. Browser console for error messages
2. Backend logs for API errors
3. Network tab in DevTools for API requests
4. Component props and state in React DevTools
