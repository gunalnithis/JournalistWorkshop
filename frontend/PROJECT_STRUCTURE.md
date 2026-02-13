# Project Structure Guide

## Complete File Tree

```
frontend/
│
├── 📁 app/
│   ├── 📁 components/
│   │   ├── Header.jsx                 (🆕 Navigation header)
│   │   ├── Footer.jsx                 (🆕 Footer section)
│   │   ├── Sidebar.jsx                (🆕 Upcoming workshops)
│   │   ├── WorkshopCard.jsx           (✏️ Updated - expandable)
│   │   ├── RegisterModal.jsx          (✏️ Updated - validation)
│   │   └── Notification.jsx           (✏️ Updated - auto-dismiss)
│   │
│   ├── layout.tsx                     (✏️ Updated - Header/Footer)
│   ├── page.tsx                       (✏️ Updated - full feed)
│   ├── globals.css                    (Original styling)
│   └── next-env.d.ts                  (TypeScript)
│
├── 📁 services/
│   └── api.js                         (✏️ Updated - fetchAvailable)
│
├── 📁 public/
│   └── (your assets)
│
├── 📄 .env.local                      (🆕 API config)
├── 📄 .gitignore                      (Git ignore)
├── 📄 .next/                          (Build output)
├── 📄 node_modules/                   (Dependencies)
│
├── 📄 package.json                    (Dependencies list)
├── 📄 package-lock.json               (Lock file)
├── 📄 next.config.ts                  (Next.js config)
├── 📄 tsconfig.json                   (TypeScript config)
├── 📄 postcss.config.mjs              (Tailwind CSS)
├── 📄 eslint.config.mjs               (ESLint rules)
│
├── 📄 README.md                       (Original readme)
├── 📄 INTEGRATION_GUIDE.md            (🆕 API setup)
├── 📄 COMPLETE_BUILD.md               (🆕 Full docs)
└── 📄 CHECKLIST.md                    (🆕 Progress tracker)

Legend:
🆕 = Newly created
✏️ = Updated/Modified
```

---

## Component Relationships

```
layout.tsx
│
├── Header.jsx
├── Main Content (children)
│   └── page.tsx
│       ├── Sidebar.jsx
│       │   └── (Shows upcoming workshops)
│       │
│       └── WorkshopCard.jsx (multiple)
│           ├── RegisterModal.jsx
│           └── Expanded Details Modal
│               └── Resources Display
│
├── Notification.jsx (floating)
└── Footer.jsx
```

---

## Data Flow

```
page.tsx (State Management)
│
├── [State] workshops
├── [State] registeredWorkshops
├── [State] loading
├── [State] notification
└── [State] searchTerm
    │
    ├── fetchAvailableWorkshops()
    │   └── api.js (API calls)
    │       └── Backend API
    │
    ├── Sidebar.jsx (receives workshops)
    │   └── Filters upcoming workshops
    │
    ├── WorkshopCard.jsx (receives filtered)
    │   ├── Shows workshop info
    │   ├── Register button → RegisterModal
    │   └── View Details → Expanded Modal
    │
    ├── RegisterModal.jsx
    │   ├── validateForm()
    │   └── registerWorkshop()
    │       └── api.js
    │
    └── Notification.jsx
        └── Shows success/error
```

---

## API Endpoints Expected

```
Backend: http://localhost:5000/api

GET /api/workshops?isActive=true
├── Response: [Workshop, Workshop, ...]
└── Fields: id, title, date, time, trainer, image, description, 
            isActive, resources[]

POST /api/register
├── Body: { name, email, phone, workPlace, workshopId, workshopTitle }
└── Response: { message, registrationId, data }

POST /api/cancel
├── Body: { email, workshopId }
└── Response: { message }

GET /api/registrations/:email (optional)
├── Response: [Registration, Registration, ...]
└── Use: Check user's current registrations
```

---

## Component Props Reference

### Header
```jsx
<Header />
// No props required
// Features: Mobile menu, navigation links
```

### Footer
```jsx
<Footer />
// No props required
// Features: Contact info, social links, copyright
```

### Sidebar
```jsx
<Sidebar workshops={workshops} />
// Props:
//   - workshops (array): All workshop objects
// Features: Upcoming workshops, resources, pro tips
```

### WorkshopCard
```jsx
<WorkshopCard
  workshop={workshop}
  isRegistered={false}
  onRegistrationSuccess={() => {}}
  onCancellationSuccess={() => {}}
  onError={(msg) => {}}
/>
// Features: Display card, expand details, register/cancel
```

### RegisterModal
```jsx
<RegisterModal
  workshop={workshop}
  onClose={() => {}}
  onRegistrationSuccess={() => {}}
  onError={(msg) => {}}
/>
// Features: Form with validation, API call
```

### Notification
```jsx
<Notification
  message="Success!"
  type="success"
  duration={3000}
  onClose={() => {}}
/>
// Types: success, error, info, warning
```

---

## Environment Variables

```env
# .env.local

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# For production
# NEXT_PUBLIC_API_URL=https://your-domain.com/api
```

**Note:** `NEXT_PUBLIC_` prefix makes it available in browser

---

## LocalStorage Keys

```javascript
// User email for future reference
localStorage.getItem("userEmail")
localStorage.setItem("userEmail", "user@example.com")
```

---

## State Management Overview

### page.tsx State
```javascript
const [workshops, setWorkshops] = useState([])
// All available workshops from API

const [registeredWorkshops, setRegisteredWorkshops] = useState(new Set())
// Set of workshop IDs user is registered for

const [loading, setLoading] = useState(true)
// Loading state during API fetch

const [notification, setNotification] = useState(null)
// Current notification to display

const [searchTerm, setSearchTerm] = useState("")
// Search filter for workshops
```

---

## CSS Classes Used

### Tailwind CSS Framework
- **Responsive:** sm:, md:, lg:, xl: prefixes
- **Colors:** Green (primary), Gray (background), Red (cancel)
- **Layout:** Flexbox, Grid
- **Animations:** Transitions, hover effects, animations
- **Spacing:** Padding, margin, gaps

### Key Classes
```
bg-white          // White background
bg-green-600      // Green primary color
text-white        // White text
rounded-lg        // Rounded corners
shadow-lg         // Large shadow
hover:shadow-xl   // Hover shadow increase
transition-all    // Smooth transitions
flex              // Flexbox layout
grid              // Grid layout
gap-6             // Space between items
```

---

## File Size Overview

```
Header.jsx           ~2.5 KB
Footer.jsx           ~2.8 KB
Sidebar.jsx          ~2.5 KB
WorkshopCard.jsx     ~9.2 KB (with details modal)
RegisterModal.jsx    ~8.1 KB (with validation)
Notification.jsx     ~2.0 KB
api.js               ~3.5 KB
layout.tsx           ~1.2 KB
page.tsx             ~7.8 KB

Total: ~40 KB JavaScript (before minification)
```

---

## Testing Paths

When testing, verify these paths work:

1. **Load Page**
   - [x] Page loads
   - [x] Header visible
   - [x] Footer visible
   - [x] Sidebar visible (desktop)
   - [x] Workshop cards load

2. **Search**
   - [x] Type in search
   - [x] Cards filter
   - [x] Clear search shows all

3. **Workshop Details**
   - [x] Click "View Details"
   - [x] Modal opens
   - [x] Resources show
   - [x] Can click resource links

4. **Registration**
   - [x] Click "Register Now"
   - [x] Form opens
   - [x] Fill form fields
   - [x] Submit registration
   - [x] Card updates to show "Cancel"
   - [x] Success notification appears

5. **Cancellation**
   - [x] Click "Cancel Registration"
   - [x] Confirmation dialog shows
   - [x] Confirm cancellation
   - [x] Card updates to show "Register"
   - [x] Success notification appears

6. **Mobile**
   - [x] Hamburger menu works
   - [x] Cards stack vertically
   - [x] Buttons are clickable
   - [x] Sidebar hidden on small screens

---

## Getting Help

### Common Issues

**"Failed to load workshops"**
- Check if backend is running
- Verify `.env.local` has correct API URL
- Check Network tab in DevTools

**"Cannot register"**
- Verify form validation messages
- Check backend `/api/register` endpoint
- See browser console for error details

**Styling looks wrong**
- Clear browser cache
- Run `npm run dev` again
- Check Tailwind CSS is processing

**Mobile menu not working**
- Ensure JavaScript is enabled
- Check for console errors
- Try hard refresh (Ctrl+Shift+R)

---

## Next Phase: Backend Development

Once frontend is complete, you'll need to build:

1. **Express.js Server**
   - Port: 5000
   - Routes for workshops, registration, cancellation

2. **MongoDB Database**
   - Collections: workshops, registrations
   - Indexes for performance

3. **Validation & Security**
   - Input validation
   - CORS configuration
   - Error handling

4. **API Documentation**
   - Endpoint descriptions
   - Request/response formats
   - Error codes

Good luck! 🚀
