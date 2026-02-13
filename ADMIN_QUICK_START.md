# Admin Dashboard - Quick Start Guide

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
# Backend
cd backend
npm install pdfkit

# Frontend (already installed)
cd ../frontend
npm install
```

### 2. Start Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 3. Access Admin Dashboard
1. Open browser: `http://localhost:3000/admin/login`
2. Login with:
   - **Email:** `admin@example.com`
   - **Password:** `admin123`

## 📍 Admin Routes

- `/admin` - Dashboard home
- `/admin/login` - Admin login
- `/admin/workshops` - Manage workshops
- `/admin/workshops/create` - Create workshop
- `/admin/workshops/edit/[id]` - Edit workshop
- `/admin/users` - View all users
- `/admin/registrations` - View registrations

## 🎯 Key Features

✅ **Workshop Management**
- Create, edit, delete workshops
- Set active/inactive status
- Active workshops show on user side

✅ **User Management**
- View all registered users
- Search and filter users
- Export user list as PDF

✅ **Registration Tracking**
- View workshop-wise registrations
- See which users registered for which workshops
- Export registration lists as PDF

✅ **Dashboard Stats**
- Total workshops count
- Upcoming workshops count
- Total users count
- Total registrations count

## 🔗 Connection Flow

```
Admin creates workshop → Workshop saved to DB
                    ↓
Admin sets isActive: true → Workshop appears on user side
                    ↓
User registers → Registration saved to User.registeredWorkshops
                    ↓
Admin views registrations → Sees all user-workshop connections
```

## 📝 Important Notes

1. **Default Admin:** Created automatically on first login with `admin@example.com`
2. **Workshop Status:** Only workshops with `isActive: true` show on user side
3. **PDF Export:** Requires `pdfkit` package (install with `npm install pdfkit`)
4. **Authentication:** Currently simple token-based (upgrade to JWT for production)

## 🐛 Common Issues

**Can't login?**
- Check backend is running on port 5000
- Verify MongoDB connection
- Check browser console for errors

**Workshops not showing on user side?**
- Ensure `isActive: true` in database
- Check workshop date format (YYYY-MM-DD)

**PDF export not working?**
- Install pdfkit: `npm install pdfkit`
- Restart backend server

---

**Ready to use!** Check `ADMIN_DASHBOARD_GUIDE.md` for detailed documentation.
