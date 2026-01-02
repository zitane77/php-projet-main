/**
 * Authentication Check & User Display
 * Include this script as the LAST script in dashboard pages
 */

(function() {
    console.log('===== AUTH-CHECK.JS LOADING =====');
    
    function checkAuth() {
        console.log('checkAuth() called');
        
        // Get from localStorage
        const token = localStorage.getItem('auth_token');
        const userName = localStorage.getItem('user_name');
        
        console.log('Token from localStorage:', token ? 'EXISTS ✓' : 'MISSING ✗');
        console.log('User name from localStorage:', userName);
        
        // Update UI
        const nameDisplay = document.getElementById('user-name-display');
        if (nameDisplay) {
            nameDisplay.textContent = userName || 'Guest';
            console.log('Updated UI with user name');
        }
        
        // Add disconnect listener
        const disconnectBtn = document.getElementById('disconnect-btn');
        if (disconnectBtn) {
            disconnectBtn.addEventListener('click', function(e) {
                e.preventDefault();
                if (confirm('Logout?')) {
                    logout();
                }
            });
            console.log('Disconnect button listener added');
        }
        
        // Check auth - DON'T redirect, just log warning
        if (!token) {
            console.warn('NO AUTH TOKEN FOUND - User not authenticated');
            return false;
        }
        
        console.log('Auth check PASSED ✓');
        return true;
    }
    
    function logout() {
        console.log('Logging out...');
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_role');
        localStorage.removeItem('user_email');
        localStorage.removeItem('user_name');
        console.log('All data cleared. Redirecting...');
        window.location.href = '../login/index.html';
    }
    
    // Expose globally
    window.logout = logout;
    
    // Run check when DOM is ready
    if (document.readyState === 'loading') {
        console.log('DOM still loading, scheduling checkAuth');
        document.addEventListener('DOMContentLoaded', checkAuth);
    } else {
        console.log('DOM already loaded, running checkAuth immediately');
        checkAuth();
    }
    
    console.log('===== AUTH-CHECK.JS INITIALIZED =====');
})();

