/**
 * USER DASHBOARD - Core Functionality
 * Handles: Cards, Virements, Transactions, Balance, Notifications
 * Syncs with Admin Dashboard via localStorage
 */

class UserDashboard {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
        this.userAccounts = this.loadAccounts();
        this.userCards = this.loadCards();
        this.userTransactions = this.loadTransactions();
        this.initializeUI();
        this.startSyncListener();
    }

    // ===== INITIALIZATION =====
    initializeUI() {
        this.displayBalance();
        this.displayCards();
        this.displayTransactions();
        this.setupEventListeners();
    }

    loadAccounts() {
        const saved = localStorage.getItem('userAccounts_' + this.currentUser.id);
        if (saved) return JSON.parse(saved);
        
        return {
            current: {
                name: 'Compte Courant Principal',
                number: '****4567',
                type: 'Courant',
                balance: 5450.50,
                status: 'active'
            },
            saving: {
                name: 'Compte Réserve',
                number: '****1234',
                type: 'Épargne',
                balance: 12890.00,
                status: 'active'
            }
        };
    }

    loadCards() {
        const saved = localStorage.getItem('userCards_' + this.currentUser.id);
        if (saved) return JSON.parse(saved);
        
        return [{
            id: 'card_' + Date.now(),
            number: '****5678',
            holder: 'Client User',
            expiryMonth: '12',
            expiryYear: '26',
            cvv: '***',
            type: 'VISA',
            status: 'active',
            createdAt: new Date().toISOString()
        }];
    }

    loadTransactions() {
        const saved = localStorage.getItem('userTransactions_' + this.currentUser.id);
        if (saved) return JSON.parse(saved);
        return [];
    }

    // ===== DISPLAY METHODS =====
    displayBalance() {
        const totalBalance = this.userAccounts.current.balance + this.userAccounts.saving.balance;
        
        // Update current account
        const currentBal = document.querySelector('.account-card.current .amount');
        if (currentBal) {
            currentBal.textContent = this.formatCurrency(this.userAccounts.current.balance) + ' MAD';
        }
        
        // Update saving account
        const savingBal = document.querySelector('.account-card.saving .amount');
        if (savingBal) {
            savingBal.textContent = this.formatCurrency(this.userAccounts.saving.balance) + ' MAD';
        }
        
        console.log('✓ Balance displayed:', totalBalance);
    }

    displayCards() {
        const cardsContainer = document.getElementById('user-cards-list');
        if (!cardsContainer) return;
        
        if (this.userCards.length === 0) {
            cardsContainer.innerHTML = '<p style="text-align:center;color:#999;">No cards yet. <a href="cartes.html">Add one</a></p>';
            return;
        }
        
        cardsContainer.innerHTML = this.userCards.map(card => `
            <div style="background:#2b2b2b; padding:15px; border-radius:5px; margin:10px 0;">
                <strong>${card.type}</strong> • ${card.number}<br>
                <small>${card.holder}</small><br>
                <small style="color:#999;">${card.expiryMonth}/${card.expiryYear} • Status: ${card.status}</small>
                <button onclick="userDashboard.deleteCard('${card.id}')" style="float:right; padding:5px 10px; cursor:pointer;">Delete</button>
            </div>
        `).join('');
        
        console.log('✓ Cards displayed:', this.userCards.length);
    }

    displayTransactions() {
        const transContainer = document.querySelector('.transaction-list');
        if (!transContainer) return;
        
        const recentTrans = this.userTransactions.slice(-5).reverse();
        
        if (recentTrans.length === 0) {
            transContainer.innerHTML = '<li style="text-align:center;color:#999;">No transactions yet</li>';
            return;
        }
        
        transContainer.innerHTML = recentTrans.map(trans => `
            <li class="transaction-item">
                <span class="transaction-date">${new Date(trans.date).toLocaleDateString()}</span>
                <span class="transaction-label">${trans.label}</span>
                <span class="transaction-amount ${trans.type === 'debit' ? 'debit' : 'credit'}">
                    ${trans.type === 'debit' ? '- ' : '+ '} ${this.formatCurrency(trans.amount)} MAD
                </span>
                <small style="color:#999;margin-left:10px;">${trans.status}</small>
            </li>
        `).join('');
        
        console.log('✓ Transactions displayed:', recentTrans.length);
    }

    // ===== CARD MANAGEMENT =====
    addCard(cardData) {
        const newCard = {
            id: 'card_' + Date.now(),
            number: '****' + cardData.lastDigits,
            holder: cardData.holder || this.currentUser.name,
            expiryMonth: cardData.expiryMonth,
            expiryYear: cardData.expiryYear,
            cvv: '***',
            type: cardData.type || 'VISA',
            status: 'pending_validation',
            createdAt: new Date().toISOString()
        };
        
        this.userCards.push(newCard);
        this.saveCards();
        
        // Notify admin
        this.notifyAdminCardRequest(newCard);
        
        console.log('✓ Card added (pending admin approval):', newCard.id);
        alert('Card added! Admin approval required.');
        return newCard;
    }

    deleteCard(cardId) {
        if (!confirm('Delete this card?')) return;
        
        this.userCards = this.userCards.filter(c => c.id !== cardId);
        this.saveCards();
        this.displayCards();
        
        console.log('✓ Card deleted:', cardId);
    }

    // ===== TRANSFER (VIREMENT) =====
    processVirement(sourceAccount, recipientIban, amount, reference) {
        // Validation
        if (!sourceAccount || !recipientIban || amount <= 0) {
            alert('Invalid transfer data');
            return false;
        }
        
        const source = sourceAccount === 'current' ? this.userAccounts.current : this.userAccounts.saving;
        
        if (source.balance < amount) {
            alert('Insufficient balance');
            return false;
        }
        
        // Process transfer
        source.balance -= amount;
        
        const transaction = {
            id: 'trans_' + Date.now(),
            type: 'debit',
            label: `Virement to ${recipientIban}`,
            amount: amount,
            date: new Date().toISOString(),
            status: 'pending_validation',
            reference: reference,
            sourceAccount: sourceAccount,
            recipientIban: recipientIban,
            createdBy: 'user'
        };
        
        this.userTransactions.push(transaction);
        this.saveAccounts();
        this.saveTransactions();
        this.displayBalance();
        this.displayTransactions();
        
        // Notify admin for validation
        this.notifyAdminTransaction(transaction);
        
        console.log('✓ Virement created (pending validation):', transaction.id);
        alert('Transfer submitted! Awaiting admin validation.');
        return true;
    }

    // ===== PERSISTENCE =====
    saveAccounts() {
        localStorage.setItem('userAccounts_' + this.currentUser.id, JSON.stringify(this.userAccounts));
        console.log('✓ Accounts saved to localStorage');
    }

    saveCards() {
        localStorage.setItem('userCards_' + this.currentUser.id, JSON.stringify(this.userCards));
        console.log('✓ Cards saved to localStorage');
    }

    saveTransactions() {
        localStorage.setItem('userTransactions_' + this.currentUser.id, JSON.stringify(this.userTransactions));
        console.log('✓ Transactions saved to localStorage');
    }

    // ===== ADMIN NOTIFICATIONS =====
    notifyAdminCardRequest(card) {
        const cardRequests = JSON.parse(localStorage.getItem('pendingCardRequests') || '[]');
        cardRequests.push({
            cardId: card.id,
            userId: this.currentUser.id,
            userName: this.currentUser.name,
            cardType: card.type,
            cardNumber: card.number,
            status: 'pending',
            requestedAt: new Date().toISOString()
        });
        localStorage.setItem('pendingCardRequests', JSON.stringify(cardRequests));
    }

    notifyAdminTransaction(transaction) {
        const pendingTrans = JSON.parse(localStorage.getItem('pendingTransactions') || '[]');
        pendingTrans.push({
            ...transaction,
            userId: this.currentUser.id,
            userName: this.currentUser.name
        });
        localStorage.setItem('pendingTransactions', JSON.stringify(pendingTrans));
    }

    // ===== SYNC FROM ADMIN =====
    startSyncListener() {
        setInterval(() => this.checkAdminUpdates(), 2000);
    }

    checkAdminUpdates() {
        // Check for card validation updates
        const cardUpdates = JSON.parse(localStorage.getItem('cardValidationUpdates') || '[]');
        cardUpdates.forEach(update => {
            if (update.userId === this.currentUser.id) {
                const card = this.userCards.find(c => c.id === update.cardId);
                if (card) {
                    card.status = update.status; // 'approved' or 'rejected'
                    this.saveCards();
                    this.displayCards();
                    
                    const message = update.status === 'approved' 
                        ? '✓ Your card has been approved!' 
                        : '✗ Your card request was rejected.';
                    console.log(message);
                    this.showNotification(message);
                }
            }
        });

        // Check for transaction validation updates
        const transUpdates = JSON.parse(localStorage.getItem('transactionValidationUpdates') || '[]');
        transUpdates.forEach(update => {
            if (update.userId === this.currentUser.id) {
                const trans = this.userTransactions.find(t => t.id === update.transactionId);
                if (trans) {
                    trans.status = update.status; // 'approved' or 'rejected'
                    
                    if (update.status === 'rejected') {
                        // Refund the money
                        const source = trans.sourceAccount === 'current' 
                            ? this.userAccounts.current 
                            : this.userAccounts.saving;
                        source.balance += trans.amount;
                        this.saveAccounts();
                        this.displayBalance();
                    }
                    
                    this.saveTransactions();
                    this.displayTransactions();
                    
                    const message = update.status === 'approved' 
                        ? '✓ Your transfer has been approved!' 
                        : '✗ Your transfer was rejected and funds refunded.';
                    console.log(message);
                    this.showNotification(message);
                }
            }
        });
    }

    // ===== UTILITIES =====
    formatCurrency(amount) {
        return new Intl.NumberFormat('fr-FR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }

    showNotification(message) {
        const notifPanel = document.getElementById('notifications-panel');
        if (notifPanel) {
            const notif = document.createElement('div');
            notif.className = 'notification success';
            notif.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
            notifPanel.insertBefore(notif, notifPanel.firstChild);
            setTimeout(() => notif.remove(), 5000);
        }
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // Virement form
        const virementForm = document.querySelector('form');
        if (virementForm && virementForm.closest('.page-content')) {
            virementForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processVirement(
                    document.getElementById('compte-source')?.value.includes('Courant') ? 'current' : 'saving',
                    document.getElementById('destinataire')?.value,
                    parseFloat(document.getElementById('montant')?.value || 0),
                    document.getElementById('reference')?.value
                );
                virementForm.reset();
            });
        }

        // Card form
        const cardForm = document.getElementById('card-form');
        if (cardForm) {
            cardForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addCard({
                    lastDigits: document.getElementById('card-last-digits')?.value,
                    holder: document.getElementById('card-holder')?.value,
                    expiryMonth: document.getElementById('card-month')?.value,
                    expiryYear: document.getElementById('card-year')?.value,
                    type: document.getElementById('card-type')?.value || 'VISA'
                });
                cardForm.reset();
                this.displayCards();
            });
        }
    }
}

// Initialize
let userDashboard;
document.addEventListener('DOMContentLoaded', () => {
    userDashboard = new UserDashboard();
    console.log('✓ User Dashboard initialized');
});
