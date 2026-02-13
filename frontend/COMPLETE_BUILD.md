# Workshop Hub - Complete Frontend Build

## Overview
Your Next.js frontend is now fully built with a professional website layout, dynamic workshop feed, expandable details, and resource management. All components are connected to work with your Express.js backend API.

## 📁 Project Structure

```
frontend/
├── app/
│   ├── components/
│   │   ├── Header.jsx              ✅ Navigation header with mobile menu
│   │   ├── Footer.jsx              ✅ Footer with contact & social links
│   │   ├── Sidebar.jsx             ✅ Upcoming workshops & resources
│   │   ├── WorkshopCard.jsx        ✅ Workshop card with expandable details
│   │   ├── RegisterModal.jsx       ✅ Registration form with validation
│   │   └── Notification.jsx        ✅ Success/Error notifications
│   ├── layout.tsx                  ✅ Root layout with Header/Footer
│   ├── page.tsx                    ✅ Main page with workshop feed
│   ├── globals.css
│   └── ...
├── services/
│   └── api.js                      ✅ Backend API integration
├── .env.local                      ✅ Environment configuration
└── package.json
```

## 🎨 Component Details

### Header Component
**Location:** `app/components/Header.jsx`
- Navigation bar with Workshop Hub logo
- Desktop and mobile responsive menu
- Navigation links: Workshops, Upcoming, Resources, About
- Sticky positioning for easy access

### Footer Component
**Location:** `app/components/Footer.jsx`
- Contact information (email, phone, address)
- Social media links (Twitter, Facebook, LinkedIn, YouTube)
- Quick links section
- Copyright notice with current year

### Sidebar Component
**Location:** `app/components/Sidebar.jsx`
**Props:**
- `workshops` (array): All workshop data

**Features:**
- Shows upcoming workshops (next 3 months)
- Learning resources section with quick links
- Pro tips box
- Sticky positioning for easy reference
- Only visible on large screens (hidden on mobile)

### WorkshopCard Component
**Location:** `app/components/WorkshopCard.jsx`
**Props:**
- `workshop` (object): Workshop data
- `isRegistered` (boolean): Registration status
- `onRegistrationSuccess` (function): Success callback
- `onCancellationSuccess` (function): Cancellation callback
- `onError` (function): Error handler

**Features:**
- Workshop image with hover zoom effect
- Registered status badge
- Title, description, date, time, trainer
- Register/Cancel buttons (dynamic based on status)
- View Details button opens expandable modal
- Resources preview showing number of available resources
- **Expandable Details Modal:**
  - Full description
  - Date & Time info
  - Trainer details
  - Resources section with clickable links
  - Action buttons (Register/Cancel/Close)

### RegisterModal Component
**Location:** `app/components/RegisterModal.jsx`
**Features:**
- Form validation for: name, email, phone, workplace
- Inline error messages with clear feedback
- Loading state during submission
- Saves user email to localStorage
- API integration with `/api/register`

### Notification Component
**Location:** `app/components/Notification.jsx`
**Types:**
- ✅ Success (green)
- ❌ Error (red)
- ℹ️ Info (blue)
- ⚠️ Warning (yellow)

**Features:**
- Auto-dismiss after 3 seconds
- Manual close button
- Positioned top-right corner
- Smooth slide-in animation

### Layout Component
**Location:** `app/layout.tsx`
**Includes:**
- Header (navigation)
- Main content area
- Footer (contact/links)

### Home Page
**Location:** `app/page.tsx`
**Features:**
- Fetches available workshops from `/api/workshops?isActive=true`
- Search functionality (by title, trainer, topic)
- Workshop count display
- Loading spinner
- Error handling with fallback data
- Responsive grid layout (2 columns on desktop, 1 on mobile)
- Integration with Sidebar for related content

## 🔌 API Integration

### API Service Layer
**Location:** `services/api.js`

#### Available Functions:

1. **fetchAvailableWorkshops()**
   ```javascript
   const workshops = await fetchAvailableWorkshops();
   // GET /api/workshops?isActive=true
   // Returns: Array of active workshops
   ```

2. **registerWorkshop(userData)**
   ```javascript
   await registerWorkshop({
     name: "John Doe",
     email: "john@example.com",
     phone: "123-456-7890",
     workPlace: "News Corp",
     workshopId: 1,
     workshopTitle: "Investigative Journalism"
   });
   // POST /api/register
   ```

3. **cancelWorkshop(userData)**
   ```javascript
   await cancelWorkshop({
     email: "john@example.com",
     workshopId: 1
   });
   // POST /api/cancel
   ```

4. **fetchWorkshops()** - Fetch all workshops
   ```javascript
   // GET /api/workshops
   ```

5. **getUserRegistrations(email)** - Get user's registrations
   ```javascript
   // GET /api/registrations/:email
   ```

### Expected API Responses

#### Workshop Object Structure
```json
{
  "id": 1,
  "title": "Investigative Journalism",
  "date": "2026-02-10",
  "time": "10:00 AM",
  "trainer": "Sarah Mitchell",
  "image": "https://via.placeholder.com/400x200",
  "description": "Learn advanced techniques...",
  "isActive": true,
  "resources": [
    {
      "type": "pdf",
      "name": "Research Methods Guide",
      "url": "/resources/research-guide.pdf"
    },
    {
      "type": "video",
      "name": "Interview Techniques",
      "url": "https://youtube.com/watch?v=example"
    },
    {
      "type": "link",
      "name": "Free Research Tools",
      "url": "https://investigativeresources.com"
    }
  ]
}
```

#### Registration Response
```json
{
  "message": "Registration successful",
  "registrationId": "123abc",
  "data": { ... }
}
```

## 🎯 Key Features

### 1. Responsive Design
- Mobile-first approach
- Breakpoints for tablets and desktops
- Hamburger menu on mobile
- Touch-friendly buttons

### 2. Search Functionality
- Search by workshop title, trainer, or topic
- Real-time filtering
- Results count display

### 3. Workshop Details
- Click "View Details" to see expanded information
- Modal overlay with full description
- Resources section with clickable links
- Register/Cancel actions within modal

### 4. Resources Management
- Support for PDF, video, and link resources
- Resource type indicators with emojis
- External links open in new tabs
- Preview of available resources on card

### 5. Registration System
- Form validation with inline error messages
- Phone number format validation
- Email validation
- Workplace requirement
- Saves user email for future reference

### 6. State Management
- React useState for local state
- useEffect for data fetching
- Set for tracking registered workshops
- Proper loading and error states

### 7. Notifications
- Success feedback after registration/cancellation
- Error messages with descriptions
- Auto-dismissing notifications
- Manual close option

## 🚀 Running the Application

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
cd frontend
npm install
```

### Configuration
Update `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production:
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

## 📋 State Flow

```
page.tsx
├── Fetches available workshops on mount
├── Manages workshop registration state
├── Manages notification state
├── Passes state to components:
│   ├── WorkshopCard
│   │   ├── Shows register/cancel buttons
│   │   ├── Opens RegisterModal
│   │   └── Opens expandable details
│   └── Sidebar
│       ├── Filters upcoming workshops
│       └── Shows learning resources
└── Updates UI on registration/cancellation
```

## 🎨 Styling

- **Framework:** Tailwind CSS
- **Colors:**
  - Primary: Green (#16a34a)
  - Background: Gray (#f3f4f6)
  - Text: Dark Gray (#1f2937)
- **Responsive Classes:** sm:, md:, lg:, xl:

## 🔒 LocalStorage Usage

User email is stored in localStorage for:
- Retrieving user registrations
- Pre-filling email in forms
- Canceling registrations

Key: `userEmail`

## 📱 Mobile Responsiveness

- **Mobile (< 768px):**
  - Single column layout
  - Hamburger menu
  - Full-width cards
  - Stacked buttons

- **Tablet (768px - 1024px):**
  - Two column layout
  - Full navigation
  - Cards with padding

- **Desktop (> 1024px):**
  - Three column layout with sidebar
  - Full navigation
  - Optimal spacing

## 🐛 Error Handling

1. **API Errors:**
   - Fallback to sample data
   - User-friendly error messages
   - Retry options in notifications

2. **Form Validation:**
   - Real-time validation
   - Inline error messages
   - Clear requirements

3. **Network Errors:**
   - Timeout handling
   - Connection error messages
   - Graceful degradation

## 🔄 Data Flow

### Registration Flow
1. User clicks "Register Now"
2. RegisterModal opens
3. User fills and submits form
4. API POST request to `/api/register`
5. Success → Add workshop to registered set
6. Update UI to show "Cancel Registration"
7. Display success notification

### Cancellation Flow
1. User clicks "Cancel Registration"
2. Confirmation dialog shown
3. API POST request to `/api/cancel`
4. Success → Remove workshop from registered set
5. Update UI to show "Register Now"
6. Display success notification

### Workshop Fetch Flow
1. Page mounts
2. Fetch from `/api/workshops?isActive=true`
3. Update workshops state
4. Sidebar filters upcoming workshops
5. Display in grid

## 🎓 Learning Resources Sidebar

Features:
- **📅 Upcoming Workshops:** Shows next 3 months
- **📚 Resources:** Quick links to:
  - Journalism Guide
  - Video Tutorials
  - News Feeds
  - Community Forum
  - Best Practices
- **💡 Pro Tip:** Certificate achievement info

## 📞 Contact & Support

- **Email:** [info@workshophub.com](mailto:info@workshophub.com)
- **Phone:** +1 (234) 567-890
- **Address:** 123 Journalism Lane, Media City, MC 12345

## 🚀 Next Steps

1. **Connect Backend:**
   - Ensure Express.js server running on port 5000
   - Set up MongoDB with workshop data
   - Implement API endpoints

2. **Customize:**
   - Update brand colors and logo
   - Modify contact information
   - Add your own resources

3. **Deploy:**
   - Deploy frontend to Vercel/Netlify
   - Deploy backend to cloud provider
   - Update `.env.local` with production API URL

4. **Enhancements:**
   - Add user authentication
   - User profile page
   - Workshop filtering by category
   - Email notifications
   - Payment integration
   - Admin dashboard

## 📚 Files Created/Modified

✅ **Created:**
- `app/components/Header.jsx`
- `app/components/Footer.jsx`
- `app/components/Sidebar.jsx`
- `.env.local`
- `INTEGRATION_GUIDE.md`
- `COMPLETE_BUILD.md` (this file)

✅ **Modified:**
- `app/layout.tsx`
- `app/page.tsx`
- `app/components/WorkshopCard.jsx`
- `app/components/RegisterModal.jsx`
- `app/components/Notification.jsx`
- `services/api.js`

## 🎉 You're All Set!

Your Workshop Hub frontend is ready to connect with your backend. Start the development server and test the features. Enjoy building! 🚀
