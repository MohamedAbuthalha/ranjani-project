# 🌞 Eastman Addo Solar - Quick Start Guide

## ⚡ Quick Start (30 seconds)

```bash
# Start the development server
npm run dev

# Open in browser
# http://localhost:3002
```

---

## 📋 What You Can Do

### 👤 As a Customer:
1. Browse solar panels on the home page
2. Click "Add to Quote" on any product
3. Fill out the quote form with your information
4. Submit your quote request
5. See your quote summary in real-time

### 👨‍💼 As an Admin:
1. Navigate to /admin
2. **Products Tab**: Add, edit, or delete solar panels
3. **Quotes Tab**: View customer requests and change their status
4. Manage pricing and product specifications

---

## 🔗 Page URLs

| Page | URL |
|------|-----|
| Home | http://localhost:3002 |
| Get Quote | http://localhost:3002/quote |
| Admin | http://localhost:3002/admin |

---

## 🎨 Features at a Glance

✅ **Responsive Design** - Works on mobile, tablet, and desktop
✅ **Product Catalog** - 4 solar panels ready to go
✅ **Quote System** - Customers can request quotes
✅ **Admin Panel** - Manage products and quotes
✅ **Real-time Updates** - Add/edit/delete operations work instantly
✅ **Toast Notifications** - User feedback on all actions
✅ **Dark Mode** - Full dark mode support

---

## 📱 Testing Checklist

- [ ] Home page loads with hero and products
- [ ] Click "Add to Quote" → Goes to quote page with product added
- [ ] Fill quote form and submit → Quote appears in admin panel
- [ ] Admin panel: Add new product → Appears in product catalog
- [ ] Admin panel: Change quote status → Status updates instantly
- [ ] Mobile menu works on small screens
- [ ] Dark mode toggle works

---

## 🛠️ Useful Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 📦 Pre-loaded Products

| Product | Price | Wattage | Category |
|---------|-------|---------|----------|
| Premium 400W | $850 | 400W | Residential |
| Professional 500W | $1,050 | 500W | Commercial |
| Economy 300W | $650 | 300W | Residential |
| Ultra-Efficient 450W | $950 | 450W | Premium |

---

## 🐛 Troubleshooting

**Port Already in Use?**
- The app automatically tries ports 3000, 3001, 3002
- Or kill the process: `npx kill-port 3000 3001 3002`

**Components Not Loading?**
- Clear browser cache: `Ctrl+Shift+Delete`
- Restart dev server: `npm run dev`

**API Errors?**
- Check that dev server is running
- Look at browser console for error messages
- API routes are at `/api/products` and `/api/quotes`

---

## 💾 Data Management

- **Data Storage**: Currently in-memory (resets on server restart)
- **Session Storage**: Quote cart uses browser session storage
- **For Production**: Replace with real database (MongoDB, PostgreSQL, etc.)

---

## 🎯 Next Steps

1. **Customize Branding**
   - Update company name in Header/Footer
   - Change logo in `/public` folder
   - Update colors in `tailwind.config.ts`

2. **Add Database**
   - Connect MongoDB/PostgreSQL
   - Replace in-memory storage in `/api` routes

3. **Enable Authentication**
   - Add admin login to `/admin` routes
   - Implement JWT or session-based auth

4. **Deploy**
   - Push to GitHub
   - Deploy to Vercel: `vercel`
   - Or use `npm run build && npm start`

---

## 📞 Support

All code is TypeScript with full type safety. Components are reusable and well-structured.

**Main Files to Edit:**
- Components: `components/` folder
- Pages: `app/` folder
- Styling: `app/globals.css` and Tailwind config
- APIs: `app/api/` folder

---

**🚀 You're all set! Visit http://localhost:3002 to see your solar company website in action!**
