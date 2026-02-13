# 🎯 Quick Reference Guide

## Components At A Glance

### 🏠 Header
```jsx
// Features
- Logo with "WB" badge
- Navigation menu
- Mobile hamburger menu
- Sticky positioning
```

### 🏢 Footer
```jsx
// Features
- Contact information
- Social media links
- Quick links
- Copyright notice
```

### 📱 Sidebar (Desktop only)
```jsx
// Features
- Upcoming workshops (3 months)
- Learning resources
- Pro tips
- Sticky positioning
```

### 📋 Workshop Card
```jsx
// Features
- Image with hover zoom
- Title & description
- Date, time, trainer
- Registration status badge
- View Details button
- Register/Cancel button
- Resources preview
```

### 🔍 Expanded Details Modal
```jsx
// Features
- Full description
- Formatted date & time
- Trainer info
- Resources with links
- Action buttons
- Close button
```

### 📝 Registration Modal
```jsx
// Features
- Form fields validation
- Error messages
- Loading state
- Submit button
- Cancel button
```

### 🔔 Notification
```jsx
// Features
- Auto-dismiss (3 sec)
- Types: success, error, info, warning
- Manual close button
- Positioned top-right
```

---

## API Endpoints

### GET /api/workshops?isActive=true
```
Returns: Array of workshop objects
Used: Initial page load
Error Handling: Fallback to sample data
```

### POST /api/register
```
Body: {
  name, email, phone, workPlace,
  workshopId, workshopTitle
}
Returns: { message, registrationId }
Used: User registration
```

### POST /api/cancel
```
Body: { email, workshopId }
Returns: { message }
Used: Cancel registration
```

---

## State Variables

```javascript
// page.tsx
workshops              // Array of workshops
registeredWorkshops    // Set of registered workshop IDs
loading                // Boolean
error                  // String or null
notification           // Object or null
searchTerm            // String for filtering
```

---

## LocalStorage

```javascript
localStorage.getItem("userEmail")    // Get email
localStorage.setItem("userEmail", email)  // Set email
```

---

## Tailwind Classes Used

```
Layout: flex, grid, gap-*, justify-*, items-*
Colors: bg-green-600, text-white, bg-gray-50
Spacing: p-6, m-4, mb-8, gap-3
Effects: shadow-lg, hover:shadow-xl, rounded-lg
Responsive: sm:, md:, lg:, xl:
States: hover:, disabled:, focus:
Animation: transition-all, duration-300
```

---

## Form Validation

```javascript
// RegisterModal validates:
✓ Name: Required, min 2 chars
✓ Email: Valid email format
✓ Phone: 10+ chars, valid format
✓ Workplace: Required, non-empty

// Error messages display inline
// Form submits only if all valid
```

---

## Error Handling

```
Network Error
└─ Show error message
└─ Display fallback data
└─ Allow user to retry

API Error
└─ User-friendly message
└─ Log to console
└─ Try next time

Validation Error
└─ Inline error message
└─ Highlight field
└─ Clear on user input
```

---

## Component Tree

```
<RootLayout>
  <Header />
  <main>
    <HomePage>
      <SearchInput />
      <MainContent>
        <WorkshopCard (multiple)>
          <RegisterModal />
          <DetailsModal>
            <ResourcesList />
          </DetailsModal>
        </WorkshopCard>
      </MainContent>
      <Sidebar>
        <UpcomingList />
        <ResourcesList />
      </Sidebar>
    </HomePage>
    <Notification />
  </main>
  <Footer />
</RootLayout>
```

---

## Key Files Reference

| File | Purpose |
|------|---------|
| layout.tsx | Root layout wrapper |
| page.tsx | Home page, state mgmt |
| api.js | Backend API calls |
| Header.jsx | Navigation |
| Footer.jsx | Contact & links |
| Sidebar.jsx | Upcoming & resources |
| WorkshopCard.jsx | Workshop display |
| RegisterModal.jsx | Registration form |
| Notification.jsx | Toast messages |

---

## Setup Checklist

```
✓ Next.js project created
✓ Components built (6 files)
✓ API service configured
✓ Layout integrated
✓ Page built with feed
✓ Search functionality
✓ Form validation
✓ Error handling
✓ Mobile responsive
✓ Documentation complete
```

---

## Browser DevTools Tips

### Check Network
- Verify API calls being made
- Check response data format
- Look for CORS errors

### Check Console
- Log messages and errors
- Validate form submissions
- Track state changes

### Check Application
- View localStorage data
- Check cookies
- Monitor storage usage

### Check Elements
- Inspect component structure
- View CSS classes
- Check responsive breakpoints

---

## Common Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production
npm start

# Run linter
npm run lint

# Format code (if configured)
npm run format
```

---

## Environment Variables

```env
# Required
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Optional for production
NODE_ENV=production
```

---

## Mobile Breakpoints

```
Mobile:  < 640px  (sm)
Tablet:  640px    (md) to 1024px
Desktop: 1024px   (lg) and above

Sidebar: Hidden on md, visible on lg
Header:  Always visible, menu toggles
Footer:  Full width on all sizes
```

---

## Success Flow

```
1. Page loads → fetchAvailableWorkshops()
2. Workshops display in grid
3. User searches or clicks card
4. Click "Register" → Modal opens
5. Fill form → Validate → Submit
6. API POST /api/register
7. Success → Update state
8. Button changes to Cancel
9. Show notification
10. Done!
```

---

## Error Recovery

```
API fails
└─ Show error message
└─ Display fallback data
└─ User can still see content

Form invalid
└─ Show inline errors
└─ User fixes and retries

Network timeout
└─ Show error notification
└─ User can retry

Missing email
└─ Prompt user
└─ Save for next time
```

---

## Performance Tips

- Components are optimized
- Minimal re-renders
- useEffect dependencies set
- No unnecessary state updates
- CSS is minified in production

---

## Accessibility Features

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Alt text on images
- Focus visible on buttons
- Color contrast ratios met

---

## Testing Scenarios

### Happy Path
- User registers successfully
- Cancels registration
- Searches workshops

### Error Path
- API fails → Show fallback
- Network error → Show message
- Invalid form → Show errors

### Edge Cases
- No workshops available
- Search returns nothing
- User already registered
- Multiple registrations

---

## Deployment Checklist

```
Before deploying:
✓ Update .env with production API
✓ Run npm run build
✓ Test production build locally
✓ Check for console errors
✓ Verify all links work
✓ Test on mobile devices
✓ Check image optimization
✓ Verify API endpoints
```

---

## Useful Shortcuts

```javascript
// Clear localStorage
localStorage.clear()

// Get all registered
registeredWorkshops.forEach(id => console.log(id))

// Check API URL
console.log(process.env.NEXT_PUBLIC_API_URL)

// Test notification
setNotification({
  message: "Test message",
  type: "success"
})
```

---

## Need Help?

1. **Check docs** → INTEGRATION_GUIDE.md
2. **Review structure** → PROJECT_STRUCTURE.md
3. **Track progress** → CHECKLIST.md
4. **Read overview** → COMPLETE_BUILD.md

---

## Next Phase

Once backend is ready:
1. Update API_BASE_URL in .env.local
2. Start backend server
3. Run frontend: npm run dev
4. Test workflows
5. Fix any integration issues
6. Deploy both

---

**You're all set! 🚀**
