# 🚀 Quick Start Guide - BankPro

## 5-Minute Setup

### 1. **Start the Server**
```bash
cd /Applications/MAMP/htdocs/php-projet-main
php -S localhost:8080
```

### 2. **Open in Browser**
```
http://localhost:8080/login/index.html
```

### 3. **Login with Demo Account**

#### **Option A: Client Dashboard**
```
Role: Client
Email: client@bankpro.com
Password: Admin123456
```
✅ Redirects to: `http://localhost:8080/Accueil/dashboard.html`

#### **Option B: Admin Dashboard**
```
Role: Admin
Email: admin@bankpro.com
Password: Admin123456
2FA Code: 123456
```
✅ Redirects to: `http://localhost:8080/Admin/admin_dashboard.html`

---

## 📋 What You Can Do

### Client Dashboard 🏦
- View multiple accounts (Current, Savings, Business)
- Transfer money between accounts
- Add new bank cards
- View transaction history
- See balance charts in real-time
- All changes update charts instantly

### Admin Dashboard 💼
- View 6 dashboard tabs
- Manage users (add, edit, delete)
- Monitor all transactions
- Validate card information
- View advanced statistics
- Export data to CSV

---

## 🎯 Try These Actions

### On Client Dashboard:
1. **View Accounts**: See all 3 accounts with balances
2. **Make a Transfer**: Click "New Transfer" → Fill form → Charts update instantly
3. **Add a Card**: Click "Add Card" → Validate card format → Card appears in list
4. **Check Charts**: See balance chart and spending pie chart

### On Admin Dashboard:
1. **Switch Tabs**: Click any of the 6 navigation tabs
2. **Search Users**: Use search box to find users
3. **Filter Transactions**: Select filter dropdown to view transaction types
4. **Export Data**: Click export buttons to download CSV files
5. **View Charts**: See user growth, revenue, and statistics

---

## 📁 File Structure

```
Your Project
├── login/
│   ├── index.html      ← START HERE
│   ├── script.js       (Authentication logic)
│   └── style.css       (Login styling)
│
├── Accueil/            (Client Dashboard)
│   ├── dashboard.html  ← MAIN CLIENT PAGE
│   ├── dashboard.js    (All functionality)
│   └── style.css       (All styling)
│
└── Admin/              (Admin Dashboard)
    ├── admin_dashboard.html  ← MAIN ADMIN PAGE
    ├── admin_dashboard.js    (All functionality)
    └── admin_style.css       (All styling)
```

---

## 🎨 Features at a Glance

| Feature | Client | Admin | Notes |
|---------|--------|-------|-------|
| View Accounts | ✅ | - | 3 accounts with balances |
| Transfer Money | ✅ | - | Real-time balance update |
| Add Cards | ✅ | - | With validation |
| View Transactions | ✅ | ✅ | Different layouts |
| Charts | ✅ | ✅ (8 charts) | Real-time updates |
| User Management | - | ✅ | Add/Edit/Delete |
| Search | ✅ | ✅ | Real-time filtering |
| Export | - | ✅ | CSV format |
| 2FA | - | ✅ | Admin only |

---

## 💡 Pro Tips

### ⚡ Fast Features to Try
1. **Transfer**: Click "New Transfer" → See balance change instantly
2. **Add Card**: Type any 16-digit number → Validates automatically
3. **Search Users**: Start typing in admin search → Instant results
4. **Charts**: Make a transfer → Bar chart updates instantly
5. **Export**: Click export button → CSV file downloads

### 🎯 Testing Scenarios
- **Test Validation**: Try invalid card numbers, amounts
- **Test Charts**: Add account, transfer money → See updates
- **Test Search**: Search for users by name or email
- **Test Tabs**: Switch between admin tabs → Different content
- **Test Responsive**: Open on phone → Layout adapts

### 🔒 Security Notes
- Demo accounts are for testing only
- 2FA code is 123456 (hardcoded for demo)
- Real implementation would use backend API
- All data is in localStorage (not persistent after clear)

---

## 🐛 Troubleshooting

### Issue: Page doesn't load
**Fix**: Check PHP server is running (`php -S localhost:8080`)

### Issue: Charts not showing
**Fix**: Refresh page (F5) → Check browser console

### Issue: Login redirect fails
**Fix**: Check file paths are correct, clear localStorage

### Issue: Mobile view broken
**Fix**: Check viewport meta tag in HTML

### Issue: Data not saving after refresh
**Fix**: Data is in localStorage only (reload clears it)

---

## 📚 Learn More

Read these files for detailed information:
- `ADMIN_FEATURES.md` - Complete admin features guide
- `IMPLEMENTATION_GUIDE.md` - Full technical documentation
- `COMPLETION_REPORT.md` - Project status and deliverables
- `README.md` - Project overview

---

## 🎉 You're All Set!

1. ✅ Server running on `localhost:8080`
2. ✅ Open `login/index.html`
3. ✅ Use demo credentials
4. ✅ Explore features
5. ✅ Check out the code

**Happy exploring! 🚀**

---

## 📞 Need Help?

- Check browser console: Press F12 → Console tab
- Look for error messages
- Try different browsers
- Clear cache/localStorage

---

**Last Updated**: December 2024
**Project**: BankPro Banking Dashboard
**Version**: 1.0.0
