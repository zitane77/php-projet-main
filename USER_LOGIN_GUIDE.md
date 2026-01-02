# 👤 User Login & Disconnect System

## Overview
A complete login/logout system has been added to all user dashboard pages with user profile display and disconnect functionality.

## Features Added

### 1. **Short Login System**
- Integrated with existing login page (`/login/index.html`)
- Fixed bug where form inputs weren't being read correctly
- Now properly captures email/account ID and credentials

### 2. **User Profile Display**
- Shows current logged-in user name in navigation bar
- Displays user avatar icon
- Updates automatically based on localStorage data

### 3. **Disconnect Button**
- Red button with logout icon in navbar
- One-click logout with confirmation dialog
- Clears all session data from localStorage
- Redirects to login page

### 4. **Authentication Check**
- All pages check for valid auth token
- Redirects to login if not authenticated
- Prevents unauthorized access

---

## Updated Pages

### User Dashboard Pages (All Updated):
✅ `/Accueil/dashboard.html` - Main dashboard
✅ `/Accueil/comptes.html` - Accounts page
✅ `/Accueil/transaction.html` - Transactions page
✅ `/Accueil/services.html` - Services page
✅ `/Accueil/profil.html` - Profile page

### New Files Created:
- `/Accueil/auth-check.js` - Authentication check script (included in all pages)

### Modified Files:
- `/login/script.js` - Fixed login form input references
- `/Accueil/style.css` - Added user section styling
- `/Accueil/dashboard.js` - Added logout functionality

---

## How It Works

### Login Flow:
```
1. User visits login page: http://localhost:8080/login/index.html
2. Selects "Client" role
3. Enters email (e.g., client@bankpro.com)
4. Enters password
5. Submits form
6. Redirected to dashboard with auth token saved
7. User name appears in navbar
```

### Logout Flow:
```
1. User clicks "Déconnexion" (Disconnect) button in navbar
2. Confirmation dialog appears
3. User confirms logout
4. All session data cleared from localStorage
5. Redirected back to login page
```

### Authentication Check:
```
- Every page loads auth-check.js
- Script checks for valid auth_token in localStorage
- If no token found, redirects to login
- If token exists, displays user name and enables disconnect button
```

---

## UI Components

### User Section in Navbar:
```html
<!-- Appears on right side of navbar -->
<div class="user-section">
    <span class="user-info">
        <i class="fas fa-user-circle"></i>
        <span class="user-name" id="user-name-display">Client</span>
    </span>
    <button class="btn-disconnect" id="disconnect-btn">
        <i class="fas fa-sign-out-alt"></i> Déconnexion
    </button>
</div>
```

### Styling:
- **Color**: Red gradient (#dc3545 → #c82333) for logout button
- **Hover Effect**: Button raises and glows on hover
- **Responsive**: On mobile, user name hides and shows only icon + button
- **Icons**: Font Awesome icons (user-circle, sign-out-alt)

---

## Test Credentials

### Client Login:
- **Email**: `client@bankpro.com`
- **Password**: `Admin123456`
- **Destination**: Dashboard after login

### Admin Login:
- **Email**: `admin@bankpro.com`
- **Password**: `Admin123456`
- **2FA Code**: `123456`
- **Destination**: Admin dashboard

---

## Testing Instructions

### Test 1: Login Process
1. Open: http://localhost:8080/login/index.html
2. Select "Client" role
3. Enter email: `client@bankpro.com`
4. Enter password: `Admin123456`
5. Click "Se Connecter"
6. ✅ Should redirect to dashboard

### Test 2: User Display
1. After login, check navbar right side
2. ✅ Should see user icon + "Client User" text
3. ✅ Red "Déconnexion" button visible

### Test 3: Logout Process
1. Click "Déconnexion" button
2. ✅ Confirmation dialog appears
3. Click "OK"
4. ✅ Redirected to login page
5. ✅ All localStorage data cleared

### Test 4: Authentication Check
1. After logout, try accessing: http://localhost:8080/Accueil/dashboard.html directly
2. ✅ Should redirect back to login (no auth token)
3. Login again, ✅ should access dashboard normally

### Test 5: Navigation Between Pages
1. Login to dashboard
2. Click "Comptes" → ✅ User info persists
3. Click "Transactions" → ✅ User info persists
4. Click "Services" → ✅ User info persists
5. Click "Profil" → ✅ User info persists
6. Logout from any page → ✅ Redirects to login

### Test 6: Mobile Responsiveness
1. Open dashboard in mobile view (< 768px)
2. ✅ User name text hidden
3. ✅ Icons + button still visible
4. ✅ Button is clickable and functional

---

## Data Flow

### On Login:
```javascript
// Saved to localStorage:
auth_token = "client_token_1672678400000"
user_role = "client"
user_email = "client@bankpro.com"
user_name = "Client User"
```

### On Page Load:
```javascript
// Check localStorage for:
if (localStorage.getItem('auth_token')) {
    // Display user info
    // Show disconnect button
} else {
    // Redirect to login
}
```

### On Logout:
```javascript
// Clear all localStorage items:
localStorage.removeItem('auth_token');
localStorage.removeItem('user_role');
localStorage.removeItem('user_email');
localStorage.removeItem('user_name');
// + other app data...
```

---

## Files Modified Summary

| File | Changes |
|------|---------|
| `/login/script.js` | Fixed input field ID references (username → account-id) |
| `/Accueil/dashboard.html` | Added user-section with profile & disconnect button |
| `/Accueil/dashboard.js` | Added logout functionality and auth check |
| `/Accueil/style.css` | Added .user-section, .user-info, .btn-disconnect styles |
| `/Accueil/comptes.html` | Added user-section + auth-check.js script |
| `/Accueil/transaction.html` | Added user-section + auth-check.js script |
| `/Accueil/services.html` | Added user-section + auth-check.js script |
| `/Accueil/profil.html` | Added user-section + auth-check.js script |

### New Files Created:
| File | Purpose |
|------|---------|
| `/Accueil/auth-check.js` | Reusable authentication check script for all pages |

---

## Security Considerations

✅ **Session Storage**: Uses localStorage (client-side) - suitable for demo/prototype
⚠️ **Production Note**: For production, should use:
  - Secure HTTP-only cookies
  - Server-side session management
  - Token expiration
  - CSRF protection
  - Password hashing (never store plain text)

---

## Troubleshooting

### Issue: "Redirect loop on login"
**Cause**: auth_token not being set
**Solution**: Check browser localStorage after login to ensure token is saved

### Issue: "User name not showing"
**Cause**: user_name not set in localStorage
**Solution**: Verify login script is saving user_name field

### Issue: "Logout button not working"
**Cause**: auth-check.js not loaded
**Solution**: Ensure `<script src="auth-check.js"></script>` is in HTML

### Issue: "Can access dashboard without login"
**Cause**: Direct URL access bypassing login
**Solution**: This is by design (demo). In production, use server-side auth

---

## Future Enhancements

- [ ] Remember me functionality
- [ ] Session timeout warning
- [ ] Two-factor authentication for logout
- [ ] Logout from all devices
- [ ] Activity log (last login, locations)
- [ ] Password change requirement
- [ ] Account lockout after failed attempts
- [ ] Email notifications for login/logout
- [ ] IP whitelisting

---

## Version
**v1.0** - Initial release with basic login/logout
**Date**: January 2, 2026
