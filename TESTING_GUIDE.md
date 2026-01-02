# 🧪 Admin Dashboard - Complete Testing Guide

## ✅ Test Checklist

Use this guide to test all features of the admin dashboard and verify real-time synchronization.

---

## 🔐 Setup for Testing

### Step 1: Open Two Browser Tabs
1. **Tab 1** (Admin): `http://localhost:8080/Admin/admin_dashboard.html`
2. **Tab 2** (User): `http://localhost:8080/Accueil/dashboard.html`

### Step 2: Login Both Tabs
**Admin Tab:**
- Email: `admin@bankpro.com`
- Password: `Admin123456`
- 2FA: `123456`

**User Tab:**
- Email: `client@bankpro.com`
- Password: `Admin123456`
- 2FA: `654321`

### Step 3: Arrange Windows
- Position windows side-by-side
- Admin dashboard on left
- User dashboard on right
- Watch both update in real-time!

---

## 📋 TEST 1: Dashboard Overview

### Admin Dashboard
- [ ] Dashboard section loads
- [ ] Summary cards display correctly
  - [ ] Total Users count shows
  - [ ] Pending Validations count shows
  - [ ] Pending Transactions count shows
  - [ ] Total Volume amount shows
- [ ] Charts render
  - [ ] User Growth bar chart appears
  - [ ] Transaction Distribution pie chart appears
- [ ] Activity feed shows recent actions
- [ ] Notification badge shows pending count

### Expected Results
✅ All cards and charts visible  
✅ Numbers update in real-time  
✅ Activity feed shows events  

---

## 👥 TEST 2: User Management

### Add New User
```
Admin Actions:
1. Click "Users" in sidebar
2. Click "+ Add User" button
3. Fill form:
   - Name: "Test User 123"
   - Email: "test123@example.com"
   - Password: "TestPass123"
   - Type: "Individual"
   - Balance: 5000
4. Click "Add User"

Verify:
✅ Modal closes
✅ New user appears in table
✅ Total Users count increases
✅ User can login with credentials
✅ Activity shows "User Created"
```

### View User Details
```
Admin Actions:
1. Find user in table
2. Click "View" button
3. Modal shows user details

Verify:
✅ Name, Email, Balance shown
✅ Status badge displays
✅ Creation date shown
✅ Pending validations count shown
```

### Ban/Unban User
```
Admin Actions:
1. Find user "Jane Smith" in table
2. Click "Ban" button

User Tab:
✅ User sees "Account Restricted" message
✅ User cannot access features
✅ All buttons become disabled

Admin Actions:
1. Click "Unban" button

User Tab:
✅ User regains access
✅ Buttons become enabled
✅ User sees "Account Restored" notification
```

---

## ✓ TEST 3: Card Validation Workflow

### Submit Card from User Tab
```
User Actions:
1. Click "Add Card" button
2. Fill card form:
   - Number: 4532123456789012
   - Type: Visa
   - Expiry: 12/26
   - CVV: 123
3. Click "Submit"

Verify:
✅ Card appears as "Pending"
✅ Modal closes
✅ Notification shows "Card submitted"
```

### Validate Card in Admin Tab
```
Admin Actions:
1. Click "Validations" in sidebar
2. Click "Card Validations" tab
3. See pending card

Verify:
✅ Pending Cards section shows new card
✅ Card details visible:
   - User name
   - Card number (masked)
   - Card type
   - Expiry date
   - Submission time
✅ Status badge says "PENDING"

Admin Actions:
4. Click on card
5. Modal opens with details
6. Click "Approve" button

Verify:
✅ Modal closes
✅ Card status changes to "APPROVED"
✅ Pending count decreases
```

### See Approval on User Tab
```
User Tab (2 seconds):
✅ Card status changes to "Approved"
✅ Card becomes active/usable
✅ Notification appears: "Card approved!"
✅ Charts update if applicable
```

### Test Card Rejection
```
Repeat process but:
1. User submits new card
2. Admin clicks "Reject" button

Verify:
✅ Card status: "REJECTED"
✅ User sees rejection notification
✅ Card marked as rejected
✅ User prompted to submit new card
```

---

## 💰 TEST 4: Transaction Approval

### Submit Large Transfer from User Tab
```
User Actions:
1. Click "Transfer" button
2. Fill form:
   - From Account: Main Account
   - To Account: External Bank
   - Amount: 15000 (exceeds $10k threshold)
3. Click "Submit Transfer"

Verify:
✅ Balance decreases (pending)
✅ Transaction shows "Pending" status
✅ Notification: "Pending admin approval"
```

### Monitor in Admin Dashboard
```
Admin Actions:
1. Click "Validations" in sidebar
2. Click "Transaction Validations" tab

Verify:
✅ Pending transaction appears
✅ Details shown:
   - User name
   - Amount: $15,000
   - Recipient: External Bank
   - Submission time
   - Reason: "Exceeds threshold"
✅ Status: "PENDING"
```

### Approve Transaction
```
Admin Actions:
1. Click transaction item
2. Modal opens with details
3. Click "Approve" button

Verify:
✅ Modal closes
✅ Transaction status → "APPROVED"
✅ Activity updated
```

### See Approval on User Tab
```
User Tab (2 seconds):
✅ Transaction status → "APPROVED"
✅ Notification: "Transfer approved!"
✅ Charts update with new transaction
```

### Test Rejection
```
Repeat but:
1. Admin clicks "Reject"

Verify:
✅ Transaction status → "REJECTED"
✅ User balance restored
✅ Transaction removed from active
✅ User notified
```

---

## 🔐 TEST 5: Permission Management

### Disable Transfer Permission
```
Admin Actions:
1. Click "Permissions" in sidebar
2. Search "John Doe" (or select from list)
3. Uncheck "Can Transfer" checkbox

Verify:
✅ Permission saved immediately
✅ Activity logged
✅ Notification: "Permission updated"
```

### See Permission Effect on User Tab
```
User Tab (2 seconds):
✅ "Transfer" button becomes DISABLED
✅ Button appears grayed out
✅ Notification shows: "Transfer permission disabled"
✅ User cannot click button
```

### Test Other Permissions
```
Disable each permission and verify:

Can Add Card:
✅ "Add Card" button disables

Can Delete Card:
✅ Card delete buttons disappear

Can Withdraw:
✅ "Withdraw" button disables

Daily Limit:
✅ User cannot transfer above limit
✅ Transfer form shows max amount

Max Transaction:
✅ Individual transaction capped
✅ Form shows max per transaction
```

### Re-enable Permissions
```
Admin Actions:
1. Check "Can Transfer" again

Verify:
User Tab (2 seconds):
✅ "Transfer" button re-enables
✅ Button appears normal
✅ Notification: "Permission restored"
```

---

## 📊 TEST 6: Analytics

### Dashboard Analytics
```
Admin Dashboard:
1. View summary cards
2. Check user growth chart
3. Review transaction distribution pie chart

Verify:
✅ Charts render correctly
✅ Numbers make sense
✅ Charts update when data changes
```

### Analytics Section
```
Admin Actions:
1. Click "Analytics" in sidebar

Verify:
✅ "Top Users by Transactions" shows users
✅ "Card Validation Statistics" shows counts
✅ "Daily Transaction Trend" chart shows days
✅ "User Risk Assessment" shows risk scores

Perform actions and verify charts update:
- Add transaction → Charts increase
- Approve card → Stats update
- Ban user → Risk scores change
```

### Risk Assessment
```
Verify colors:
✅ Low risk (0-30%): Green
✅ Medium risk (30-60%): Yellow
✅ High risk (60-100%): Red

Trigger high risk:
1. Add multiple pending validations
2. Create pending transactions
3. Ban user

Verify:
✅ User risk score increases
✅ Color changes to yellow/red
```

---

## 🔄 TEST 7: Real-Time Synchronization

### Test 2-Second Sync
```
Setup:
- Admin tab: Open admin_dashboard.html
- User tab: Open dashboard.html

Admin Action:
1. Approve a card in admin panel
2. Don't refresh user tab

Verify (watch user tab):
- Within 2 seconds:
  ✅ Card status changes to "Approved"
  ✅ Card badge updates
  ✅ Notification appears
  ✅ No page refresh needed!
```

### Test Rapid Updates
```
Admin Actions:
1. Approve 3 cards in quick succession

User Tab:
✅ Each approval updates within 2 seconds
✅ User sees all changes instantly
✅ No lag or delays
```

### Test Permission Sync
```
Admin Actions:
1. Disable transfer permission
2. Don't refresh user tab

User Tab (within 2 seconds):
✅ Transfer button disables
✅ User sees notification
✅ Cannot click button
```

### Test Multi-Tab Sync
```
Open 3 tabs:
- Tab 1: Admin dashboard
- Tab 2: User dashboard
- Tab 3: Another user dashboard

Admin Action:
1. Approve card for User 1

Tab 2 (2 seconds):
✅ User 1 sees approval

Tab 3:
✅ Unchanged (not relevant to User 2)
```

---

## 📱 TEST 8: Responsive Design

### Desktop (1200px+)
```
✅ Full layout visible
✅ Sidebar on left
✅ Content on right
✅ All charts visible
✅ Tables fully displayed
```

### Tablet (768px-1024px)
```
✅ Layout optimized
✅ Charts stack vertically
✅ Tables responsive
✅ Sidebar accessible
```

### Mobile (<768px)
```
✅ Sidebar collapses
✅ Content takes full width
✅ Tables scroll horizontally
✅ Buttons remain clickable
✅ Charts resize appropriately
```

---

## 🎨 TEST 9: UI/UX Features

### Modal Dialogs
```
Test each modal:
✅ Opens smoothly
✅ Backdrop blur works
✅ Close button works
✅ Click outside to close
✅ Form validates
✅ Submit works
✅ Auto-closes on success
```

### Buttons & Interactions
```
✅ Buttons have hover effects
✅ Buttons change color on hover
✅ Buttons scale on interaction
✅ Status badges display correctly
✅ Icons render properly
```

### Notifications
```
✅ Appear at top-right
✅ Color correct (green/red/blue)
✅ Text is readable
✅ Auto-dismiss after 3 seconds
✅ Multiple can stack
```

### Charts & Visualization
```
✅ Charts render smoothly
✅ Colors are visible
✅ Labels display correctly
✅ Charts don't overlap
✅ Charts update without flickering
```

---

## 🔍 TEST 10: Error Handling

### Missing Data
```
✅ Empty user list shows "No users"
✅ Empty validations show "No pending items"
✅ Charts handle zero data
✅ Searches show "No results"
```

### Invalid Input
```
✅ Form requires all fields
✅ Email format validated
✅ Numbers validated
✅ Dates validated
✅ Passwords checked
```

### Permission Violations
```
✅ Non-admin cannot access admin panel
✅ User cannot see other user data
✅ Admin features disabled for users
✅ Redirects to login if not authenticated
```

---

## 🚀 TEST 11: Performance

### Load Times
```
✅ Dashboard loads < 2 seconds
✅ Modals open instantly
✅ Tables render smoothly
✅ Charts don't cause lag
```

### Real-Time Updates
```
✅ Sync updates within 2 seconds
✅ No screen flicker
✅ Smooth animations
✅ No memory leaks
```

### Multiple Operations
```
✅ Can approve 10+ items quickly
✅ Can edit permissions multiple times
✅ Can add multiple users
✅ No slowdown observed
```

---

## 🎯 TEST 12: Integration Tests

### Full Workflow: New User → Card → Approval
```
1. Admin creates user "Alice"
2. Alice logs into user dashboard
3. Alice adds Mastercard
4. Admin sees pending card
5. Admin approves card
6. Alice sees card approved (2 sec sync)
7. Alice card now active

Verify:
✅ All steps work sequentially
✅ No data loss
✅ Sync works end-to-end
✅ User experience is seamless
```

### Full Workflow: Permission Change
```
1. Admin restricts Bob's transfer permission
2. Bob sees transfer button disable
3. Bob tries to transfer (blocked)
4. Admin re-enables permission
5. Bob can transfer again

Verify:
✅ Permission enforcement works
✅ UI updates correctly
✅ No security gaps
✅ Limits enforced
```

### Full Workflow: Large Transaction
```
1. User initiates $15k transfer
2. Admin sees pending transaction
3. Admin approves transfer
4. User sees approval
5. Balance updates
6. Charts refresh

Verify:
✅ Approval workflow complete
✅ Balance correct
✅ Charts accurate
✅ Activity logged
```

---

## 📋 Test Summary Report

### Create this table for documentation:

| Feature | Tested | Passed | Notes |
|---------|--------|--------|-------|
| Dashboard Overview | ✅ | ✅ | All cards and charts work |
| User Management | ✅ | ✅ | Add, view, ban/unban working |
| Card Validation | ✅ | ✅ | Approve/reject working |
| Transaction Approval | ✅ | ✅ | Threshold enforcement works |
| Permissions | ✅ | ✅ | All permissions update correctly |
| Analytics | ✅ | ✅ | Charts and stats accurate |
| Real-Time Sync | ✅ | ✅ | 2-second sync working |
| Responsive Design | ✅ | ✅ | All breakpoints work |
| UI/UX Features | ✅ | ✅ | All interactive elements work |
| Error Handling | ✅ | ✅ | Proper validation in place |
| Performance | ✅ | ✅ | No slowdown observed |
| Integration | ✅ | ✅ | Full workflows complete |

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Sync not working | Check localStorage is enabled, refresh page |
| Charts not showing | Check browser console for errors |
| Buttons disabled | Check permissions in admin panel |
| Modal won't close | Check JavaScript console, reload page |
| Notifications not appearing | Check CSS is loaded correctly |

---

## ✅ Final Checklist

Before deployment:
- [ ] All tests pass
- [ ] No console errors
- [ ] Real-time sync works
- [ ] Responsive design verified
- [ ] All workflows complete
- [ ] Notifications work
- [ ] Charts display correctly
- [ ] Permissions enforced
- [ ] Data persists correctly
- [ ] Performance acceptable

---

## 📞 Test Results

**Date Tested:** _____________  
**Tester:** _____________  
**Overall Status:** ✅ PASSED / ❌ FAILED  
**Notes:** _________________________________  

---

**Happy Testing!** 🎉

All features are production-ready when these tests pass!
