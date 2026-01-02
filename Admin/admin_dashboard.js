// ===== ADMIN DASHBOARD SYSTEM =====
// Complete admin system with real-time sync, validation, permissions, and analytics

class AdminDashboard {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.cardValidations = [];
        this.transactionValidations = [];
        this.transactions = [];
        this.activities = [];
        this.settings = this.loadSettings();
        this.selectedValidation = null;
        
        this.initializeAdmin();
        this.setupEventListeners();
        this.loadInitialData();
        this.startRealTimeSync();
    }

    // ===== INITIALIZATION =====
    initializeAdmin() {
        const admin = JSON.parse(localStorage.getItem('currentUser'));
        if (!admin || admin.role !== 'admin') {
            window.location.href = '/login/index.html';
            return;
        }
        this.currentUser = admin;
        document.getElementById('adminName').textContent = admin.name || 'Admin';
    }

    setupEventListeners() {
        // Section navigation
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.switchSection(section);
            });
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());

        // Add user button
        document.getElementById('addUserBtn')?.addEventListener('click', () => this.openAddUserModal());

        // Modal closes
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.remove('active');
            });
        });

        // Add user form
        document.getElementById('addUserForm')?.addEventListener('submit', (e) => this.handleAddUser(e));

        // Validation modal buttons
        document.getElementById('approveBtn')?.addEventListener('click', () => this.approveValidation());
        document.getElementById('rejectBtn')?.addEventListener('click', () => this.rejectValidation());

        // Validation tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchValidationTab(e));
        });

        // Transaction filters
        document.getElementById('transactionSearch')?.addEventListener('input', () => this.filterTransactions());
        document.getElementById('transactionStatusFilter')?.addEventListener('change', () => this.filterTransactions());

        // Permission search
        document.getElementById('permissionSearch')?.addEventListener('input', () => this.filterPermissions());

        // Settings save
        document.getElementById('saveSettingsBtn')?.addEventListener('click', () => this.saveSettings());
    }

    // ===== DATA LOADING =====
    loadInitialData() {
        this.loadUsersFromStorage();
        this.generateValidations();
        this.generateTransactions();
        this.generateActivities();
        this.renderDashboard();
        this.renderUsersTable();
        this.renderValidations();
        this.renderTransactions();
        this.renderPermissions();
        this.renderAnalytics();
        this.updateNotificationBadge();
    }

    loadUsersFromStorage() {
        const storedUsers = JSON.parse(localStorage.getItem('bankProUsers')) || [];
        this.users = storedUsers.length > 0 ? storedUsers : [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                accountType: 'Current',
                balance: 5000,
                status: 'active',
                createdAt: new Date('2025-12-01'),
                permissions: {
                    can_transfer: true,
                    can_add_card: true,
                    can_delete_card: true,
                    can_withdraw: true,
                    daily_limit: 50000,
                    max_transaction: 100000
                },
                cards: [],
                pendingValidations: 0
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123',
                accountType: 'Savings',
                balance: 15000,
                status: 'active',
                createdAt: new Date('2025-11-15'),
                permissions: {
                    can_transfer: true,
                    can_add_card: true,
                    can_delete_card: true,
                    can_withdraw: true,
                    daily_limit: 50000,
                    max_transaction: 100000
                },
                cards: [],
                pendingValidations: 1
            },
            {
                id: 3,
                name: 'Bob Wilson',
                email: 'bob@example.com',
                password: 'password123',
                accountType: 'Business',
                balance: 50000,
                status: 'inactive',
                createdAt: new Date('2025-10-20'),
                permissions: {
                    can_transfer: false,
                    can_add_card: false,
                    can_delete_card: false,
                    can_withdraw: true,
                    daily_limit: 10000,
                    max_transaction: 25000
                },
                cards: [],
                pendingValidations: 2
            }
        ];
        localStorage.setItem('bankProUsers', JSON.stringify(this.users));
    }

    generateValidations() {
        this.cardValidations = [
            {
                id: 'CV001',
                userId: 2,
                userName: 'Jane Smith',
                type: 'card',
                cardNumber: '4532 **** **** 1234',
                cardType: 'Visa',
                expiryDate: '12/26',
                status: 'pending',
                submittedAt: new Date(Date.now() - 3600000),
                reason: 'New card registration'
            },
            {
                id: 'CV002',
                userId: 3,
                userName: 'Bob Wilson',
                type: 'card',
                cardNumber: '5234 **** **** 5678',
                cardType: 'Mastercard',
                expiryDate: '08/25',
                status: 'pending',
                submittedAt: new Date(Date.now() - 7200000),
                reason: 'Card renewal'
            }
        ];

        this.transactionValidations = [
            {
                id: 'TV001',
                userId: 3,
                userName: 'Bob Wilson',
                type: 'transaction',
                amount: 15000,
                recipient: 'External Bank',
                status: 'pending',
                submittedAt: new Date(Date.now() - 1800000),
                reason: 'Large transfer (exceeds threshold)'
            }
        ];
    }

    generateTransactions() {
        const transactionTypes = ['transfer', 'withdrawal', 'deposit', 'payment'];
        this.transactions = [
            {
                id: 'TRX001',
                userId: 1,
                userName: 'John Doe',
                type: 'transfer',
                amount: 2500,
                date: new Date(Date.now() - 3600000),
                status: 'approved',
                description: 'Transfer to savings'
            },
            {
                id: 'TRX002',
                userId: 2,
                userName: 'Jane Smith',
                type: 'withdrawal',
                amount: 1000,
                date: new Date(Date.now() - 7200000),
                status: 'approved',
                description: 'ATM withdrawal'
            },
            {
                id: 'TRX003',
                userId: 3,
                userName: 'Bob Wilson',
                type: 'transfer',
                amount: 15000,
                date: new Date(Date.now() - 10800000),
                status: 'pending',
                description: 'Large international transfer'
            },
            {
                id: 'TRX004',
                userId: 1,
                userName: 'John Doe',
                type: 'payment',
                amount: 500,
                date: new Date(Date.now() - 86400000),
                status: 'approved',
                description: 'Online purchase'
            }
        ];
    }

    generateActivities() {
        this.activities = [
            { type: 'user_login', user: 'John Doe', timestamp: new Date(Date.now() - 600000), description: 'User logged in' },
            { type: 'card_added', user: 'Jane Smith', timestamp: new Date(Date.now() - 1200000), description: 'New card added' },
            { type: 'transaction', user: 'Bob Wilson', timestamp: new Date(Date.now() - 3600000), description: 'Large transfer pending review' },
            { type: 'user_created', user: 'Admin', timestamp: new Date(Date.now() - 7200000), description: 'New user registered' }
        ];
    }

    loadSettings() {
        return JSON.parse(localStorage.getItem('adminSettings')) || {
            approvalThreshold: 10000,
            defaultDailyLimit: 50000,
            maxTransactionAmount: 100000,
            autoApproveCards: false
        };
    }

    // ===== SECTION SWITCHING =====
    switchSection(sectionId) {
        document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
        
        const section = document.getElementById(sectionId);
        if (section) {
            section.classList.add('active');
            const menuItem = document.querySelector(`[data-section="${sectionId}"]`);
            if (menuItem) menuItem.classList.add('active');
            
            const titles = {
                dashboard: 'Dashboard',
                users: 'User Management',
                validations: 'Validations',
                transactions: 'Transactions',
                permissions: 'Permissions',
                analytics: 'Analytics',
                settings: 'Settings'
            };
            document.getElementById('pageTitle').textContent = titles[sectionId];
        }
    }

    // ===== DASHBOARD RENDERING =====
    renderDashboard() {
        // Summary cards
        document.getElementById('totalUsers').textContent = this.users.length;
        document.getElementById('pendingValidations').textContent = 
            this.cardValidations.filter(v => v.status === 'pending').length +
            this.transactionValidations.filter(v => v.status === 'pending').length;
        document.getElementById('pendingTransactions').textContent = 
            this.transactions.filter(t => t.status === 'pending').length;
        document.getElementById('totalTransactionAmount').textContent = '$' + 
            this.formatNumber(this.transactions.reduce((sum, t) => sum + t.amount, 0));

        // Charts
        this.drawUserGrowthChart();
        this.drawTransactionChart();

        // Activity list
        this.renderActivityList();
    }

    renderActivityList() {
        const activityList = document.getElementById('activityList');
        activityList.innerHTML = this.activities.map(activity => `
            <div class="activity-item">
                <div>
                    <div class="activity-text"><strong>${activity.type.replace(/_/g, ' ').toUpperCase()}</strong> - ${activity.description}</div>
                    <div class="activity-time">By: ${activity.user} | ${this.formatTime(activity.timestamp)}</div>
                </div>
            </div>
        `).join('');
    }

    drawUserGrowthChart() {
        const canvas = document.getElementById('userGrowthChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, 'rgba(255, 140, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 140, 0, 0)');

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        const data = [1, 2, 2, 3];
        const barWidth = canvas.width / (labels.length + 1);
        const maxValue = 4;

        data.forEach((value, i) => {
            const x = barWidth * (i + 1);
            const height = (value / maxValue) * (canvas.height - 50);
            const y = canvas.height - height - 30;

            // Bar
            ctx.fillStyle = '#ff8c00';
            ctx.fillRect(x - 20, y, 40, height);

            // Label
            ctx.fillStyle = '#e0e0e0';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], x, canvas.height - 10);
            ctx.fillText(value, x, y - 10);
        });
    }

    drawTransactionChart() {
        const canvas = document.getElementById('transactionChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const types = {};
        this.transactions.forEach(t => {
            types[t.type] = (types[t.type] || 0) + t.amount;
        });

        const colors = ['#ff8c00', '#ff6b35', '#ffa500', '#00d4ff'];
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = 80;

        const total = Object.values(types).reduce((a, b) => a + b, 0);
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

    // ===== USERS MANAGEMENT =====
    renderUsersTable() {
        const tbody = document.getElementById('usersTableBody');
        tbody.innerHTML = this.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.accountType}</td>
                <td>$${this.formatNumber(user.balance)}</td>
                <td><span class="status-badge status-${user.status}">${user.status.toUpperCase()}</span></td>
                <td>
                    <button class="btn btn-primary btn-small" onclick="admin.viewUserDetails(${user.id})">View</button>
                    <button class="btn btn-danger btn-small" onclick="admin.toggleUserStatus(${user.id})">
                        ${user.status === 'active' ? 'Ban' : 'Unban'}
                    </button>
                </td>
            </tr>
        `).join('');
    }

    openAddUserModal() {
        document.getElementById('addUserModal').classList.add('active');
    }

    handleAddUser(e) {
        e.preventDefault();
        const newUser = {
            id: this.users.length + 1,
            name: document.getElementById('newUserName').value,
            email: document.getElementById('newUserEmail').value,
            password: document.getElementById('newUserPassword').value,
            accountType: document.getElementById('newUserType').value,
            balance: parseInt(document.getElementById('newUserBalance').value),
            status: 'active',
            createdAt: new Date(),
            permissions: {
                can_transfer: true,
                can_add_card: true,
                can_delete_card: true,
                can_withdraw: true,
                daily_limit: 50000,
                max_transaction: 100000
            },
            cards: [],
            pendingValidations: 0
        };

        this.users.push(newUser);
        localStorage.setItem('bankProUsers', JSON.stringify(this.users));
        
        this.addActivity('user_created', 'New User Added', `${newUser.name} (${newUser.email})`);
        this.renderUsersTable();
        document.getElementById('addUserModal').classList.remove('active');
        document.getElementById('addUserForm').reset();
        this.showNotification('User added successfully', 'success');
    }

    viewUserDetails(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) return;

        const modal = document.getElementById('userDetailModal');
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <div class="modal-body">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Account Type:</strong> ${user.accountType}</p>
                <p><strong>Balance:</strong> $${this.formatNumber(user.balance)}</p>
                <p><strong>Status:</strong> <span class="status-badge status-${user.status}">${user.status}</span></p>
                <p><strong>Created:</strong> ${this.formatDate(user.createdAt)}</p>
                <p><strong>Pending Validations:</strong> ${user.pendingValidations}</p>
            </div>
        `;
        modal.classList.add('active');
    }

    toggleUserStatus(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) return;

        user.status = user.status === 'active' ? 'inactive' : 'active';
        localStorage.setItem('bankProUsers', JSON.stringify(this.users));
        this.addActivity('user_status_changed', `User ${user.status}`, user.name);
        this.renderUsersTable();
        this.broadcastUserUpdate(user);
        this.showNotification(`User ${user.status}`, 'success');
    }

    // ===== VALIDATIONS =====
    renderValidations() {
        // Card validations
        const cardList = document.getElementById('cardValidationsList');
        cardList.innerHTML = this.cardValidations.map(val => this.createValidationCard(val)).join('');

        // Transaction validations
        const transactionList = document.getElementById('transactionValidationsList');
        transactionList.innerHTML = this.transactionValidations.map(val => this.createValidationCard(val)).join('');

        document.querySelectorAll('.validation-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.validationId;
                this.openValidationModal(id);
            });
        });
    }

    createValidationCard(validation) {
        return `
            <div class="validation-card" data-validation-id="${validation.id}">
                <div class="validation-header">
                    <div>
                        <div class="validation-title">${validation.userName}</div>
                        <div style="color: #00d4ff; font-size: 0.9em;">${validation.reason}</div>
                    </div>
                    <span class="status-badge status-${validation.status}">${validation.status}</span>
                </div>
                <div class="validation-details">
                    <div class="detail-item">
                        <span class="detail-label">Type:</span>
                        <span>${validation.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Submitted:</span>
                        <span>${this.formatTime(validation.submittedAt)}</span>
                    </div>
                    ${validation.type === 'card' ? `
                        <div class="detail-item">
                            <span class="detail-label">Card:</span>
                            <span>${validation.cardNumber}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Type:</span>
                            <span>${validation.cardType}</span>
                        </div>
                    ` : `
                        <div class="detail-item">
                            <span class="detail-label">Amount:</span>
                            <span>$${this.formatNumber(validation.amount)}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">To:</span>
                            <span>${validation.recipient}</span>
                        </div>
                    `}
                </div>
            </div>
        `;
    }

    openValidationModal(validationId) {
        const cardVal = this.cardValidations.find(v => v.id === validationId);
        const transVal = this.transactionValidations.find(v => v.id === validationId);
        const validation = cardVal || transVal;

        if (!validation) return;
        this.selectedValidation = validation;

        const modal = document.getElementById('validationModal');
        const modalTitle = document.getElementById('validationModalTitle');
        const modalBody = document.getElementById('validationModalBody');

        modalTitle.textContent = `${validation.type.toUpperCase()} Validation - ${validation.userName}`;

        if (validation.type === 'card') {
            modalBody.innerHTML = `
                <p><strong>Card Number:</strong> ${validation.cardNumber}</p>
                <p><strong>Card Type:</strong> ${validation.cardType}</p>
                <p><strong>Expiry Date:</strong> ${validation.expiryDate}</p>
                <p><strong>Submitted:</strong> ${this.formatDate(validation.submittedAt)}</p>
            `;
        } else {
            modalBody.innerHTML = `
                <p><strong>Amount:</strong> $${this.formatNumber(validation.amount)}</p>
                <p><strong>Recipient:</strong> ${validation.recipient}</p>
                <p><strong>Type:</strong> ${validation.type}</p>
                <p><strong>Submitted:</strong> ${this.formatDate(validation.submittedAt)}</p>
            `;
        }

        modal.classList.add('active');
    }

    approveValidation() {
        if (!this.selectedValidation) return;

        this.selectedValidation.status = 'approved';
        const user = this.users.find(u => u.id === this.selectedValidation.userId);
        if (user) user.pendingValidations = Math.max(0, user.pendingValidations - 1);

        localStorage.setItem('bankProUsers', JSON.stringify(this.users));
        this.addActivity('validation_approved', 'Validation Approved', this.selectedValidation.id);
        this.renderValidations();
        this.broadcastUserUpdate(user);
        document.getElementById('validationModal').classList.remove('active');
        this.showNotification('Validation approved', 'success');
    }

    rejectValidation() {
        if (!this.selectedValidation) return;

        this.selectedValidation.status = 'rejected';
        const user = this.users.find(u => u.id === this.selectedValidation.userId);
        if (user) user.pendingValidations = Math.max(0, user.pendingValidations - 1);

        localStorage.setItem('bankProUsers', JSON.stringify(this.users));
        this.addActivity('validation_rejected', 'Validation Rejected', this.selectedValidation.id);
        this.renderValidations();
        this.broadcastUserUpdate(user);
        document.getElementById('validationModal').classList.remove('active');
        this.showNotification('Validation rejected', 'error');
    }

    switchValidationTab(e) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        e.target.classList.add('active');
        const tabId = e.target.dataset.tab;
        document.getElementById(tabId).classList.add('active');
    }

    // ===== TRANSACTIONS =====
    renderTransactions() {
        const tbody = document.getElementById('transactionsTableBody');
        tbody.innerHTML = this.transactions.map(trans => `
            <tr>
                <td>${trans.id}</td>
                <td>${trans.userName}</td>
                <td>${trans.type}</td>
                <td>$${this.formatNumber(trans.amount)}</td>
                <td>${this.formatTime(trans.date)}</td>
                <td><span class="status-badge status-${trans.status}">${trans.status}</span></td>
                <td>
                    ${trans.status === 'pending' ? `
                        <button class="btn btn-success btn-small" onclick="admin.approveTransaction('${trans.id}')">Approve</button>
                        <button class="btn btn-danger btn-small" onclick="admin.rejectTransaction('${trans.id}')">Reject</button>
                    ` : `
                        <button class="btn btn-primary btn-small" disabled>Done</button>
                    `}
                </td>
            </tr>
        `).join('');
    }

    filterTransactions() {
        const search = document.getElementById('transactionSearch').value.toLowerCase();
        const statusFilter = document.getElementById('transactionStatusFilter').value;

        const filtered = this.transactions.filter(trans => 
            (trans.userName.toLowerCase().includes(search) || trans.id.includes(search)) &&
            (statusFilter === '' || trans.status === statusFilter)
        );

        const tbody = document.getElementById('transactionsTableBody');
        tbody.innerHTML = filtered.map(trans => `
            <tr>
                <td>${trans.id}</td>
                <td>${trans.userName}</td>
                <td>${trans.type}</td>
                <td>$${this.formatNumber(trans.amount)}</td>
                <td>${this.formatTime(trans.date)}</td>
                <td><span class="status-badge status-${trans.status}">${trans.status}</span></td>
                <td>
                    ${trans.status === 'pending' ? `
                        <button class="btn btn-success btn-small" onclick="admin.approveTransaction('${trans.id}')">Approve</button>
                        <button class="btn btn-danger btn-small" onclick="admin.rejectTransaction('${trans.id}')">Reject</button>
                    ` : `
                        <button class="btn btn-primary btn-small" disabled>Done</button>
                    `}
                </td>
            </tr>
        `).join('');
    }

    approveTransaction(transId) {
        const trans = this.transactions.find(t => t.id === transId);
        if (trans) {
            trans.status = 'approved';
            this.addActivity('transaction_approved', 'Transaction Approved', `${trans.userName}: $${trans.amount}`);
            this.broadcastTransactionUpdate(trans);
            this.renderTransactions();
            this.showNotification('Transaction approved', 'success');
        }
    }

    rejectTransaction(transId) {
        const trans = this.transactions.find(t => t.id === transId);
        if (trans) {
            trans.status = 'rejected';
            this.addActivity('transaction_rejected', 'Transaction Rejected', `${trans.userName}: $${trans.amount}`);
            this.broadcastTransactionUpdate(trans);
            this.renderTransactions();
            this.showNotification('Transaction rejected', 'error');
        }
    }

    // ===== PERMISSIONS =====
    renderPermissions() {
        const list = document.getElementById('permissionsList');
        list.innerHTML = this.users.map(user => `
            <div class="permission-card">
                <div class="permission-header">
                    <span class="permission-user">${user.name}</span>
                    <span class="status-badge status-${user.status}">${user.status}</span>
                </div>
                <div class="permission-controls">
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_transfer ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_transfer', this.checked)">
                        <span>Can Transfer</span>
                    </label>
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_add_card ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_add_card', this.checked)">
                        <span>Can Add Card</span>
                    </label>
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_delete_card ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_delete_card', this.checked)">
                        <span>Can Delete Card</span>
                    </label>
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_withdraw ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_withdraw', this.checked)">
                        <span>Can Withdraw</span>
                    </label>
                    <label class="permission-control">
                        <span>Daily Limit: $</span>
                        <input type="number" value="${user.permissions.daily_limit}" 
                            onchange="admin.updatePermission(${user.id}, 'daily_limit', parseInt(this.value))">
                    </label>
                    <label class="permission-control">
                        <span>Max Transaction: $</span>
                        <input type="number" value="${user.permissions.max_transaction}" 
                            onchange="admin.updatePermission(${user.id}, 'max_transaction', parseInt(this.value))">
                    </label>
                </div>
            </div>
        `).join('');
    }

    filterPermissions() {
        const search = document.getElementById('permissionSearch').value.toLowerCase();
        const filtered = this.users.filter(u => u.name.toLowerCase().includes(search) || u.email.includes(search));
        
        const list = document.getElementById('permissionsList');
        list.innerHTML = filtered.map(user => `
            <div class="permission-card">
                <div class="permission-header">
                    <span class="permission-user">${user.name}</span>
                    <span class="status-badge status-${user.status}">${user.status}</span>
                </div>
                <div class="permission-controls">
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_transfer ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_transfer', this.checked)">
                        <span>Can Transfer</span>
                    </label>
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_add_card ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_add_card', this.checked)">
                        <span>Can Add Card</span>
                    </label>
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_delete_card ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_delete_card', this.checked)">
                        <span>Can Delete Card</span>
                    </label>
                    <label class="permission-control">
                        <input type="checkbox" ${user.permissions.can_withdraw ? 'checked' : ''} 
                            onchange="admin.updatePermission(${user.id}, 'can_withdraw', this.checked)">
                        <span>Can Withdraw</span>
                    </label>
                    <label class="permission-control">
                        <span>Daily Limit: $</span>
                        <input type="number" value="${user.permissions.daily_limit}" 
                            onchange="admin.updatePermission(${user.id}, 'daily_limit', parseInt(this.value))">
                    </label>
                    <label class="permission-control">
                        <span>Max Transaction: $</span>
                        <input type="number" value="${user.permissions.max_transaction}" 
                            onchange="admin.updatePermission(${user.id}, 'max_transaction', parseInt(this.value))">
                    </label>
                </div>
            </div>
        `).join('');
    }

    updatePermission(userId, permissionKey, value) {
        const user = this.users.find(u => u.id === userId);
        if (user) {
            user.permissions[permissionKey] = value;
            localStorage.setItem('bankProUsers', JSON.stringify(this.users));
            this.addActivity('permission_updated', `Permission Updated`, `${user.name}: ${permissionKey} = ${value}`);
            this.broadcastUserUpdate(user);
            this.showNotification(`Permission updated for ${user.name}`, 'success');
        }
    }

    // ===== ANALYTICS =====
    renderAnalytics() {
        // Top users
        const topUsersList = document.getElementById('topUsersList');
        const userTransactions = {};
        this.transactions.forEach(t => {
            userTransactions[t.userName] = (userTransactions[t.userName] || 0) + t.amount;
        });
        
        const topUsers = Object.entries(userTransactions)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);

        topUsersList.innerHTML = topUsers.map(([name, amount], idx) => `
            <div class="analytics-item">
                <span>${idx + 1}. ${name}</span>
                <span class="analytics-value">$${this.formatNumber(amount)}</span>
            </div>
        `).join('');

        // Card validation stats
        this.drawCardStatsChart();

        // Trend chart
        this.drawTrendChart();

        // Risk assessment
        this.renderRiskAssessment();
    }

    drawCardStatsChart() {
        const canvas = document.getElementById('cardStatsChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const approved = this.cardValidations.filter(c => c.status === 'approved').length;
        const pending = this.cardValidations.filter(c => c.status === 'pending').length;
        const rejected = this.cardValidations.filter(c => c.status === 'rejected').length;

        const stats = [
            { label: 'Approved', value: approved, color: '#00d084' },
            { label: 'Pending', value: pending, color: '#ffa502' },
            { label: 'Rejected', value: rejected, color: '#ff4757' }
        ];

        const barWidth = canvas.width / (stats.length + 1);
        const maxValue = Math.max(...stats.map(s => s.value), 1);

        stats.forEach((stat, i) => {
            const x = barWidth * (i + 1);
            const height = (stat.value / maxValue) * (canvas.height - 50);
            const y = canvas.height - height - 30;

            ctx.fillStyle = stat.color;
            ctx.fillRect(x - 20, y, 40, height);

            ctx.fillStyle = '#e0e0e0';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(stat.label, x, canvas.height - 10);
            ctx.fillText(stat.value, x, y - 10);
        });
    }

    drawTrendChart() {
        const canvas = document.getElementById('trendChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const dailyData = [100, 150, 120, 200, 180, 220, 250];
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

        ctx.strokeStyle = '#ff8c00';
        ctx.lineWidth = 3;
        ctx.beginPath();

        const pointWidth = canvas.width / (dailyData.length + 1);
        const maxValue = Math.max(...dailyData);

        dailyData.forEach((value, i) => {
            const x = pointWidth * (i + 1);
            const y = canvas.height - (value / maxValue) * (canvas.height - 50) - 20;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);

            ctx.fillStyle = '#ff8c00';
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.fill();

            ctx.fillStyle = '#e0e0e0';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], x, canvas.height - 5);
        });

        ctx.stroke();
    }

    renderRiskAssessment() {
        const list = document.getElementById('riskAssessmentList');
        const risks = this.users.map(user => {
            let riskScore = 0;
            if (user.status === 'inactive') riskScore += 30;
            if (user.pendingValidations > 0) riskScore += user.pendingValidations * 20;
            
            const pendingTransactions = this.transactions.filter(
                t => t.userId === user.id && t.status === 'pending'
            ).length;
            if (pendingTransactions > 0) riskScore += pendingTransactions * 15;

            return { user: user.name, score: Math.min(100, riskScore) };
        }).sort((a, b) => b.score - a.score);

        list.innerHTML = risks.map(risk => {
            const riskClass = risk.score > 60 ? 'risk-high' : risk.score > 30 ? 'risk-medium' : 'risk-low';
            return `
                <div class="analytics-item">
                    <span>${risk.user}</span>
                    <span class="${riskClass}">${risk.score}%</span>
                </div>
            `;
        }).join('');
    }

    // ===== SETTINGS =====
    saveSettings() {
        this.settings = {
            approvalThreshold: parseInt(document.getElementById('approvalThreshold').value),
            defaultDailyLimit: parseInt(document.getElementById('defaultDailyLimit').value),
            maxTransactionAmount: parseInt(document.getElementById('maxTransactionAmount').value),
            autoApproveCards: document.getElementById('autoApproveCards').checked
        };

        localStorage.setItem('adminSettings', JSON.stringify(this.settings));
        this.showNotification('Settings saved successfully', 'success');
    }

    // ===== REAL-TIME SYNC =====
    startRealTimeSync() {
        setInterval(() => {
            // Check for updates from user dashboard
            const updates = JSON.parse(localStorage.getItem('adminUpdates') || '[]');
            updates.forEach(update => {
                if (update.type === 'new_card') {
                    const user = this.users.find(u => u.id === update.userId);
                    if (user) {
                        user.pendingValidations = (user.pendingValidations || 0) + 1;
                        this.cardValidations.push({
                            id: `CV${Date.now()}`,
                            userId: user.id,
                            userName: user.name,
                            type: 'card',
                            status: 'pending',
                            submittedAt: new Date(),
                            reason: 'New card registration'
                        });
                        this.addActivity('card_submitted', 'Card Submitted', user.name);
                    }
                } else if (update.type === 'new_transaction') {
                    this.transactions.push(update.data);
                    this.addActivity('transaction_submitted', 'Transaction Submitted', update.data.description);
                }
            });

            if (updates.length > 0) {
                localStorage.setItem('adminUpdates', JSON.stringify([]));
                this.renderDashboard();
                this.renderValidations();
                this.renderTransactions();
                this.updateNotificationBadge();
            }
        }, 2000);
    }

    broadcastUserUpdate(user) {
        const userDashboardUpdate = {
            type: 'admin_permission_update',
            userId: user.id,
            permissions: user.permissions,
            status: user.status,
            timestamp: new Date()
        };
        localStorage.setItem(`userUpdate_${user.id}`, JSON.stringify(userDashboardUpdate));
    }

    broadcastTransactionUpdate(transaction) {
        const update = {
            type: 'admin_transaction_update',
            transactionId: transaction.id,
            status: transaction.status,
            timestamp: new Date()
        };
        localStorage.setItem('adminTransactionUpdate', JSON.stringify(update));
    }

    // ===== UTILITIES =====
    addActivity(type, title, description) {
        this.activities.unshift({
            type,
            timestamp: new Date(),
            description: `${title} - ${description}`
        });
        if (this.activities.length > 10) this.activities.pop();
    }

    updateNotificationBadge() {
        const pending = this.cardValidations.filter(v => v.status === 'pending').length +
                       this.transactionValidations.filter(v => v.status === 'pending').length +
                       this.transactions.filter(t => t.status === 'pending').length;
        document.getElementById('notificationBadge').textContent = pending;
    }

    formatNumber(num) {
        return num.toLocaleString();
    }

    formatDate(date) {
        return new Date(date).toLocaleDateString();
    }

    formatTime(date) {
        const now = new Date();
        const diff = now - new Date(date);
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 9999;
            animation: slideIn 0.3s ease-in;
        `;

        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #00d084 0%, #00b86d 100%)';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #ff4757 0%, #e63946 100%)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #00d4ff 0%, #00b8d4 100%)';
        }
        notification.style.color = 'white';

        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser');
            window.location.href = '/login/index.html';
        }
    }
}

// Initialize admin dashboard when DOM is ready
let admin;
document.addEventListener('DOMContentLoaded', () => {
    admin = new AdminDashboard();
});
