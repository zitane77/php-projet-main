document.addEventListener('DOMContentLoaded', function() {
    // 1. Gestion du Panneau de Notifications
    const notificationBtn = document.getElementById('notification-btn');
    const notificationsPanel = document.getElementById('notifications-panel');
    const unreadCountBadge = document.getElementById('unread-count');
    
    // Vérifie que les éléments HTML existent avant d'ajouter l'écouteur d'événement
    if (notificationBtn && notificationsPanel) {
        notificationBtn.addEventListener('click', function() {
            
            // LIGNE DE DÉBOGAGE AJOUTÉE
            console.log("Clic sur la cloche détecté ! Tentative d'affichage du panneau.");
            
            // Basculer la classe 'is-visible' pour afficher/masquer le panneau
            notificationsPanel.classList.toggle('is-visible');

            // Optionnel: Réinitialiser le compteur après l'ouverture
            if (notificationsPanel.classList.contains('is-visible')) {
                // Simuler la lecture des notifications
                unreadCountBadge.textContent = '0';
                // Assurez-vous que l'élément existe avant de changer le style (sinon erreur)
                if (unreadCountBadge) {
                    unreadCountBadge.style.backgroundColor = 'transparent';
                    unreadCountBadge.style.color = 'transparent';
                }
            } else {
                // En réalité, on rechargerait ici les notifications non lues depuis une API
            }
        });
    }

    // 2. Gestion des boutons d'action (Rappel de l'interactivité de base)
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log(`Action cliquée: ${this.textContent.trim()}`);
            // Ceci est remplacé par les liens HTML maintenant
        });
    });

    // 3. User Authentication & Disconnect
    function initializeUserSession() {
        const userNameDisplay = document.getElementById('user-name-display');
        const disconnectBtn = document.getElementById('disconnect-btn');
        
        // Get user info from localStorage
        const userName = localStorage.getItem('user_name') || 'Client';
        const userEmail = localStorage.getItem('user_email') || 'client@bank.com';
        const authToken = localStorage.getItem('auth_token');
        
        // Display user name
        if (userNameDisplay) {
            userNameDisplay.textContent = userName;
        }
        
        // Check if user is logged in
        if (!authToken) {
            // Redirect to login if not authenticated
            window.location.href = '../login/index.html';
            return;
        }
        
        // Disconnect button listener
        if (disconnectBtn) {
            disconnectBtn.addEventListener('click', function() {
                if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
                    // Clear localStorage
                    localStorage.removeItem('auth_token');
                    localStorage.removeItem('user_role');
                    localStorage.removeItem('user_email');
                    localStorage.removeItem('user_name');
                    localStorage.removeItem('users_data');
                    localStorage.removeItem('admin_activity');
                    localStorage.removeItem('validations_queue');
                    localStorage.removeItem('transactions_data');
                    
                    // Redirect to login
                    window.location.href = '../login/index.html';
                }
            });
        }
    }
    
    // Initialize user session on page load
    initializeUserSession();
});