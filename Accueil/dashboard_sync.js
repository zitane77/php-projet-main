// ===== REAL-TIME ADMIN-USER SYNC =====
class AdminUserSync {
    constructor() {
        this.currentUserId = this.getCurrentUserId();
        this.startSyncListener();
    }

    getCurrentUserId() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        return user ? user.id : null;
    }

    startSyncListener() {
        if (!this.currentUserId) return;

        // Listen for admin updates every 2 seconds
        setInterval(() => {
            const update = JSON.parse(localStorage.getItem(`userUpdate_${this.currentUserId}`) || 'null');
            
            if (update && update.type === 'admin_permission_update') {
                this.applyPermissionUpdate(update);
                localStorage.removeItem(`userUpdate_${this.currentUserId}`);
            }

            // Check for transaction status updates
            const transUpdate = JSON.parse(localStorage.getItem('adminTransactionUpdate') || 'null');
            if (transUpdate && transUpdate.type === 'admin_transaction_update') {
                this.applyTransactionStatusUpdate(transUpdate);
            }

            // Check for card validation status
            const cardUpdate = JSON.parse(localStorage.getItem('cardValidationUpdate') || 'null');
            if (cardUpdate && cardUpdate.userId === this.currentUserId) {
                this.applyCardValidationUpdate(cardUpdate);
            }
        }, 2000);
    }

    applyPermissionUpdate(update) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser && currentUser.id === update.userId) {
            currentUser.permissions = update.permissions;
            currentUser.status = update.status;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));

            // Show notification
            this.showSyncNotification('Your permissions have been updated by admin');

            // Disable/enable buttons based on permissions
            this.updateUIPermissions(update.permissions);

            // Reload dashboard if needed
            if (window.location.pathname.includes('dashboard')) {
                location.reload();
            }
        }
    }

    applyTransactionStatusUpdate(update) {
        const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
        const transaction = transactions.find(t => t.id === update.transactionId);
        
        if (transaction) {
            transaction.status = update.status;
            localStorage.setItem('transactions', JSON.stringify(transactions));

            const message = update.status === 'approved' 
                ? 'Your transaction has been approved!' 
                : 'Your transaction has been rejected';
            
            this.showSyncNotification(message);

            // Refresh charts if dashboard is open
            if (window.animateCharts) {
                window.animateCharts();
            }
        }
    }

    applyCardValidationUpdate(update) {
        const cards = JSON.parse(localStorage.getItem('userCards') || '[]');
        const card = cards.find(c => c.id === update.cardId);
        
        if (card) {
            card.status = update.status;
            localStorage.setItem('userCards', JSON.stringify(cards));

            const message = update.status === 'approved'
                ? 'Your card has been approved!'
                : 'Your card validation was rejected';
            
            this.showSyncNotification(message);
        }
    }

    updateUIPermissions(permissions) {
        // Disable/enable transfer button
        const transferBtn = document.querySelector('[onclick*="showTransferModal"]');
        if (transferBtn) {
            transferBtn.disabled = !permissions.can_transfer;
            transferBtn.style.opacity = permissions.can_transfer ? '1' : '0.5';
        }

        // Disable/enable add card button
        const addCardBtn = document.querySelector('[onclick*="showAddCardModal"]');
        if (addCardBtn) {
            addCardBtn.disabled = !permissions.can_add_card;
            addCardBtn.style.opacity = permissions.can_add_card ? '1' : '0.5';
        }
    }

    showSyncNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'sync-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: linear-gradient(135deg, #00d4ff 0%, #00b8d4 100%);
            color: white;
            border-radius: 8px;
            font-weight: 600;
            z-index: 9999;
            animation: slideIn 0.3s ease-in;
        `;

        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
}

// ===== DASHBOARD INITIALIZATION WITH SYNC =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize admin sync
    const adminSync = new AdminUserSync();

    // Existing notification handling
    const notificationBtn = document.getElementById('notification-btn');
    const notificationsPanel = document.getElementById('notifications-panel');
    const unreadCountBadge = document.getElementById('unread-count');
    
    if (notificationBtn && notificationsPanel) {
        notificationBtn.addEventListener('click', function() {
            notificationsPanel.classList.toggle('is-visible');
            if (notificationsPanel.classList.contains('is-visible')) {
                unreadCountBadge.textContent = '0';
                if (unreadCountBadge) {
                    unreadCountBadge.style.backgroundColor = 'transparent';
                    unreadCountBadge.style.color = 'transparent';
                }
            }
        });
    }

    // Load user data
    loadUserData();
    loadAccounts();
    loadTransactions();
    loadCards();
    setupEventListeners();
    drawBalanceChart();
    drawTransactionChart();
});

// ===== EXISTING DASHBOARD FUNCTIONS =====
let currentUser = null;
let accounts = [];
let transactions = [];
let userCards = [];

function loadUserData() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = '/login/index.html';
        return;
    }
    currentUser = user;
    document.getElementById('userName').textContent = user.name || 'User';
    document.getElementById('userEmail').textContent = user.email || '';
    
    // Check for permission restrictions
    const transferBtn = document.querySelector('[onclick*="showTransferModal"]');
    const addCardBtn = document.querySelector('[onclick*="showAddCardModal"]');
    
    if (transferBtn && user.permissions && !user.permissions.can_transfer) {
        transferBtn.disabled = true;
        transferBtn.style.opacity = '0.5';
        transferBtn.title = 'Transfer permission disabled by admin';
    }
    if (addCardBtn && user.permissions && !user.permissions.can_add_card) {
        addCardBtn.disabled = true;
        addCardBtn.style.opacity = '0.5';
        addCardBtn.title = 'Add card permission disabled by admin';
    }
}

function loadAccounts() {
    accounts = JSON.parse(localStorage.getItem('userAccounts')) || [
        { id: 1, name: 'Main Account', type: 'Current', balance: 5000 },
        { id: 2, name: 'Savings', type: 'Savings', balance: 10000 }
    ];

    const container = document.getElementById('accountsContainer') || document.getElementById('accounts-list');
    if (!container) return;

    let html = '';
    accounts.forEach(account => {
        html += `
            <div class="account-card">
                <div class="account-header">
                    <h3>${account.name}</h3>
                    <span class="account-type">${account.type}</span>
                </div>
                <div class="account-body">
                    <p class="account-number">****${account.id}${account.id}</p>
                    <p class="account-balance">$${account.balance.toLocaleString()}</p>
                </div>
            </div>
        `;
    });

    container.innerHTML = html || '<p>No accounts found</p>';

    // Update summary cards
    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
    const totalAccountsEl = document.getElementById('totalAccounts');
    const totalBalanceEl = document.getElementById('totalBalance');
    
    if (totalAccountsEl) totalAccountsEl.textContent = accounts.length;
    if (totalBalanceEl) totalBalanceEl.textContent = '$' + totalBalance.toLocaleString();
}

function loadTransactions() {
    transactions = JSON.parse(localStorage.getItem('userTransactions')) || [
        { id: 1, date: '2025-01-02', type: 'transfer', amount: 500, category: 'Transfer', description: 'To John Doe', status: 'completed' },
        { id: 2, date: '2025-01-01', type: 'withdrawal', amount: 200, category: 'Withdrawal', description: 'ATM Withdrawal', status: 'completed' },
        { id: 3, date: '2024-12-31', type: 'deposit', amount: 1000, category: 'Deposit', description: 'Salary', status: 'completed' }
    ];

    const container = document.getElementById('transactionsContainer') || document.querySelector('.transaction-list');
    if (!container) return;

    let html = '';
    transactions.forEach(trans => {
        const icon = trans.type === 'transfer' ? '↗️' : trans.type === 'withdrawal' ? '💸' : '↙️';
        const amountClass = trans.type === 'deposit' ? 'transaction-positive' : 'transaction-negative';
        
        html += `
            <div class="transaction-row">
                <div class="transaction-icon">${icon}</div>
                <div class="transaction-info">
                    <span class="transaction-description">${trans.description}</span>
                    <span class="transaction-date">${trans.date}</span>
                </div>
                <span class="transaction-category">${trans.category}</span>
                <span class="transaction-amount ${amountClass}">
                    ${trans.type === 'deposit' ? '+' : '-'}$${trans.amount.toLocaleString()}
                </span>
                <span class="status-badge status-${trans.status}">${trans.status}</span>
            </div>
        `;
    });

    container.innerHTML = html || '<p>No transactions</p>';

    // Update total transactions
    const totalTransEl = document.getElementById('totalTransactions');
    if (totalTransEl) totalTransEl.textContent = transactions.length;
}

function loadCards() {
    userCards = JSON.parse(localStorage.getItem('userCards')) || [
        { id: 1, number: '4532****1234', type: 'Visa', expiryDate: '12/26', cvv: '***', status: 'active' },
        { id: 2, number: '5234****5678', type: 'Mastercard', expiryDate: '08/25', cvv: '***', status: 'pending' }
    ];

    const container = document.getElementById('cardsContainer') || document.querySelector('.card-display');
    if (!container) return;

    let html = '';
    userCards.forEach((card, idx) => {
        const colors = ['#ff8c00', '#ff6b35', '#ffa500'];
        html += `
            <div class="card" style="border: 2px solid ${colors[idx % 3]}; position: relative;">
                <div style="padding: 20px;">
                    <div style="color: ${colors[idx % 3]}; font-size: 0.9em; margin-bottom: 10px;">
                        ${card.type}
                        <span class="status-badge status-${card.status}" style="float: right;">${card.status}</span>
                    </div>
                    <div style="font-size: 1.2em; margin-bottom: 15px; color: #fff; font-weight: bold;">
                        ${card.number}
                    </div>
                    <div style="display: flex; justify-content: space-between; color: #ccc; font-size: 0.9em;">
                        <span>Expires: ${card.expiryDate}</span>
                        <span>CVV: ${card.cvv}</span>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html || '<p>No cards</p>';

    // Update card count
    const totalCardsEl = document.getElementById('totalCards');
    if (totalCardsEl) totalCardsEl.textContent = userCards.length;
}

function setupEventListeners() {
    // Transfer modal
    const transferModal = document.getElementById('transferModal');
    const transferForm = document.getElementById('transferForm');
    
    if (transferForm) {
        transferForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleTransfer();
        });
    }

    // Add account modal
    const addAccountForm = document.getElementById('addAccountForm');
    if (addAccountForm) {
        addAccountForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddAccount();
        });
    }

    // Add card modal
    const addCardForm = document.getElementById('addCardForm');
    if (addCardForm) {
        addCardForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddCard();
        });
    }

    // Modal closing
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Outside click to close
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

function showTransferModal() {
    const modal = document.getElementById('transferModal');
    if (modal) modal.style.display = 'block';
}

function handleTransfer() {
    const fromAccount = document.getElementById('fromAccount')?.value;
    const amount = parseFloat(document.getElementById('transferAmount')?.value || 0);
    const toAccount = document.getElementById('toAccount')?.value;

    if (!fromAccount || !amount || !toAccount) {
        alert('Please fill all fields');
        return;
    }

    if (currentUser.permissions && !currentUser.permissions.can_transfer) {
        alert('Transfer permission disabled by admin');
        return;
    }

    // Update balance
    const account = accounts.find(a => a.id === parseInt(fromAccount));
    if (account && account.balance >= amount) {
        account.balance -= amount;
        localStorage.setItem('userAccounts', JSON.stringify(accounts));

        // Add transaction
        const newTransaction = {
            id: transactions.length + 1,
            date: new Date().toLocaleDateString(),
            type: 'transfer',
            amount: amount,
            category: 'Transfer',
            description: `To Account ${toAccount}`,
            status: 'pending'
        };
        transactions.push(newTransaction);
        localStorage.setItem('userTransactions', JSON.stringify(transactions));

        // Notify admin
        const updates = JSON.parse(localStorage.getItem('adminUpdates') || '[]');
        updates.push({
            type: 'new_transaction',
            userId: currentUser.id,
            data: newTransaction
        });
        localStorage.setItem('adminUpdates', JSON.stringify(updates));

        // Update UI
        loadAccounts();
        loadTransactions();
        animateCharts();
        document.getElementById('transferModal').style.display = 'none';
        document.getElementById('transferForm').reset();

        alert('Transfer initiated! Pending admin approval.');
    } else {
        alert('Insufficient balance');
    }
}

function handleAddAccount() {
    const accountName = document.getElementById('accountName')?.value;
    const accountType = document.getElementById('accountType')?.value;

    if (!accountName || !accountType) {
        alert('Please fill all fields');
        return;
    }

    const newAccount = {
        id: Math.max(...accounts.map(a => a.id), 0) + 1,
        name: accountName,
        type: accountType,
        balance: 0
    };

    accounts.push(newAccount);
    localStorage.setItem('userAccounts', JSON.stringify(accounts));
    loadAccounts();
    document.getElementById('addAccountModal').style.display = 'none';
    document.getElementById('addAccountForm').reset();
    alert('Account created successfully!');
}

function handleAddCard() {
    if (currentUser.permissions && !currentUser.permissions.can_add_card) {
        alert('Add card permission disabled by admin');
        return;
    }

    const cardNumber = document.getElementById('cardNumber')?.value;
    const cardType = document.getElementById('cardType')?.value;
    const expiryDate = document.getElementById('expiryDate')?.value;

    if (!cardNumber || !cardType || !expiryDate) {
        alert('Please fill all fields');
        return;
    }

    const newCard = {
        id: Math.max(...userCards.map(c => c.id), 0) + 1,
        number: cardNumber.slice(-4).padStart(cardNumber.length, '*'),
        type: cardType,
        expiryDate: expiryDate,
        cvv: '***',
        status: 'pending'
    };

    userCards.push(newCard);
    localStorage.setItem('userCards', JSON.stringify(userCards));

    // Notify admin
    const updates = JSON.parse(localStorage.getItem('adminUpdates') || '[]');
    updates.push({
        type: 'new_card',
        userId: currentUser.id
    });
    localStorage.setItem('adminUpdates', JSON.stringify(updates));

    loadCards();
    document.getElementById('addCardModal').style.display = 'none';
    document.getElementById('addCardForm').reset();
    alert('Card submitted for validation!');
}

function showAddAccountModal() {
    const modal = document.getElementById('addAccountModal');
    if (modal) modal.style.display = 'block';
}

function showAddCardModal() {
    const modal = document.getElementById('addCardModal');
    if (modal) modal.style.display = 'block';
}

function drawBalanceChart() {
    const canvas = document.getElementById('balanceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(255, 140, 0, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 140, 0, 0)');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const barWidth = canvas.width / (accounts.length + 1);
    const maxBalance = Math.max(...accounts.map(a => a.balance), 1);

    accounts.forEach((account, i) => {
        const x = barWidth * (i + 1);
        const height = (account.balance / maxBalance) * (canvas.height - 50);
        const y = canvas.height - height - 30;

        ctx.fillStyle = '#ff8c00';
        ctx.fillRect(x - 20, y, 40, height);

        ctx.fillStyle = '#e0e0e0';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(account.name, x, canvas.height - 10);
        ctx.fillText('$' + account.balance.toLocaleString(), x, y - 10);
    });
}

function drawTransactionChart() {
    const canvas = document.getElementById('transactionChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const types = {};
    transactions.forEach(t => {
        types[t.type] = (types[t.type] || 0) + t.amount;
    });

    const colors = ['#ff8c00', '#ff6b35', '#ffa500', '#00d4ff'];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;

    const total = Object.values(types).reduce((a, b) => a + b, 1);
    let currentAngle = 0;

    Object.entries(types).forEach(([type, amount], i) => {
        const sliceAngle = (amount / total) * 2 * Math.PI;

        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        currentAngle += sliceAngle;
    });
}

function animateCharts() {
    drawBalanceChart();
    drawTransactionChart();
}
