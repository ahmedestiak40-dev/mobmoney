class MobileMoneyApp {
    constructor() {
        this.init();
    }

    init() {
        // Initialize app state
        this.currentBalance = 5250.50;
        this.userPin = '1234'; // Default PIN for demo
        this.currentScreen = 'dashboardScreen';
        this.pendingTransaction = null;
        this.currentPinInput = '';
        this.isBalanceVisible = true;

        // Load data from localStorage
        this.loadData();

        // Initialize event listeners
        this.initEventListeners();

        // Load initial data
        this.updateBalanceDisplay();
        this.loadRecentTransactions();
        this.loadNotifications();
        this.loadStatement();
    }

    loadData() {
        // Load data from localStorage
        const savedBalance = localStorage.getItem('mcash_balance');
        if (savedBalance) {
            this.currentBalance = parseFloat(savedBalance);
        }

        const savedTransactions = localStorage.getItem('mcash_transactions');
        if (savedTransactions) {
            this.transactions = JSON.parse(savedTransactions);
        } else {
            this.transactions = this.getSampleTransactions();
        }

        const savedNotifications = localStorage.getItem('mcash_notifications');
        if (savedNotifications) {
            this.notifications = JSON.parse(savedNotifications);
        } else {
            this.notifications = this.getSampleNotifications();
        }

        const savedStatement = localStorage.getItem('mcash_statement');
        if (savedStatement) {
            this.statement = JSON.parse(savedStatement);
        } else {
            this.statement = this.getSampleStatement();
        }
    }

    saveData() {
        localStorage.setItem('mcash_balance', this.currentBalance);
        localStorage.setItem('mcash_transactions', JSON.stringify(this.transactions));
        localStorage.setItem('mcash_notifications', JSON.stringify(this.notifications));
        localStorage.setItem('mcash_statement', JSON.stringify(this.statement));
    }

    getSampleTransactions() {
        return [
            {
                id: 1,
                type: 'send',
                title: 'Sent to Rahim',
                mobile: '01712345678',
                amount: 500,
                date: '2024-01-15',
                time: '14:30',
                status: 'completed'
            },
            {
                id: 2,
                type: 'receive',
                title: 'Received from Karim',
                mobile: '01787654321',
                amount: 1000,
                date: '2024-01-14',
                time: '11:45',
                status: 'completed'
            },
            {
                id: 3,
                type: 'cashout',
                title: 'Cash Out',
                mobile: '01912345678',
                amount: 2000,
                date: '2024-01-13',
                time: '16:20',
                status: 'completed'
            },
            {
                id: 4,
                type: 'recharge',
                title: 'Mobile Recharge',
                mobile: '01711111111',
                amount: 100,
                date: '2024-01-12',
                time: '09:15',
                status: 'completed'
            }
        ];
    }

    getSampleNotifications() {
        return [
            {
                id: 1,
                title: 'Welcome Bonus!',
                message: 'Get ৳50 bonus on your first transaction',
                type: 'offer',
                time: '2 hours ago',
                read: false
            },
            {
                id: 2,
                title: 'Transaction Successful',
                message: 'You sent ৳500 to 01712345678',
                type: 'transaction',
                time: 'Yesterday',
                read: true
            },
            {
                id: 3,
                title: 'Security Alert',
                message: 'New device login detected',
                type: 'security',
                time: '2 days ago',
                read: false
            },
            {
                id: 4,
                title: 'New Feature',
                message: 'Try our new merchant payment feature',
                type: 'update',
                time: '1 week ago',
                read: true
            }
        ];
    }

    getSampleStatement() {
        const statement = [];
        const types = ['send', 'receive', 'cashout', 'recharge', 'bill'];
        const titles = [
            'Send Money', 'Received Money', 'Cash Out', 
            'Mobile Recharge', 'Electricity Bill', 'Internet Bill'
        ];
        
        for (let i = 0; i < 20; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            const amount = Math.floor(Math.random() * 5000) + 100;
            const daysAgo = Math.floor(Math.random() * 30);
            const date = new Date();
            date.setDate(date.getDate() - daysAgo);
            
            statement.push({
                id: i + 1,
                type: type,
                title: titles[Math.floor(Math.random() * titles.length)],
                amount: amount,
                date: date.toISOString().split('T')[0],
                time: `${Math.floor(Math.random() * 12) + 1}:${Math.random() < 0.5 ? '00' : '30'} ${Math.random() < 0.5 ? 'AM' : 'PM'}`,
                status: 'completed',
                reference: `REF${Math.floor(Math.random() * 1000000)}`
            });
        }
        
        return statement.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    initEventListeners() {
        // Screen Navigation
        document.querySelectorAll('[data-screen]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screenId = e.currentTarget.dataset.screen;
                this.switchScreen(screenId);
            });
        });

        // Balance Toggle
        document.getElementById('toggleBalance').addEventListener('click', () => {
            this.toggleBalanceVisibility();
        });

        // Refresh Balance
        document.getElementById('refreshBalance').addEventListener('click', () => {
            this.showToast('Balance refreshed', 'info');
        });

        // Quick Amount Buttons
        document.querySelectorAll('.quick-amount').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const amount = e.currentTarget.dataset.amount;
                const activeScreen = document.querySelector('.screen.active').id;
                
                if (activeScreen === 'sendMoneyScreen') {
                    document.getElementById('sendAmount').value = amount;
                } else if (activeScreen === 'addMoneyScreen') {
                    document.getElementById('addAmount').value = amount;
                } else if (activeScreen === 'cashOutScreen') {
                    document.getElementById('cashoutAmount').value = amount;
                }
            });
        });

        // Pack Options
        document.querySelectorAll('.pack-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const amount = e.currentTarget.dataset.amount;
                document.getElementById('rechargeAmount').value = amount;
            });
        });

        // Operator Options
        document.querySelectorAll('.operator-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.operator-option').forEach(op => {
                    op.classList.remove('active');
                });
                e.currentTarget.classList.add('active');
            });
        });

        // Payment Methods
        document.querySelectorAll('.method-option').forEach(option => {
            option.addEventListener('click', () => {
                document.querySelectorAll('.method-option').forEach(op => {
                    op.classList.remove('active');
                });
                option.classList.add('active');
            });
        });

        // Send Money
        document.getElementById('confirmSendBtn').addEventListener('click', () => {
            this.handleSendMoney();
        });

        // Add Money
        document.getElementById('confirmAddBtn').addEventListener('click', () => {
            this.handleAddMoney();
        });

        // Cash Out
        document.getElementById('confirmCashoutBtn').addEventListener('click', () => {
            this.handleCashOut();
        });

        // Mobile Recharge
        document.getElementById('confirmRechargeBtn').addEventListener('click', () => {
            this.handleMobileRecharge();
        });

        // Modal Controls
        document.querySelector('.close-modal').addEventListener('click', () => {
            this.hideModal();
        });

        document.getElementById('cancelTransaction').addEventListener('click', () => {
            this.hideModal();
        });

        document.getElementById('confirmTransaction').addEventListener('click', () => {
            this.executePendingTransaction();
        });

        // PIN Input Toggle
        document.getElementById('toggleSendPin').addEventListener('click', () => {
            this.togglePasswordVisibility('sendPin');
        });

        document.getElementById('toggleCashoutPin').addEventListener('click', () => {
            this.togglePasswordVisibility('cashoutPin');
        });

        // Notifications
        document.getElementById('notificationsBtn').addEventListener('click', () => {
            this.toggleNotificationPanel();
        });

        document.querySelector('.close-panel').addEventListener('click', () => {
            this.toggleNotificationPanel();
        });

        // Scan & Pay
        document.getElementById('scanPayBtn').addEventListener('click', () => {
            this.showToast('QR Scanner would open here', 'info');
        });

        // Merchant Pay
        document.getElementById('merchantPayBtn').addEventListener('click', () => {
            this.showToast('Merchant payment feature coming soon', 'info');
        });

        // Offers
        document.getElementById('offersBtn').addEventListener('click', () => {
            this.showToast('Offers section coming soon', 'info');
        });

        // Statement Filter
        document.getElementById('filterPeriod').addEventListener('change', () => {
            this.loadStatement();
        });

        document.getElementById('filterType').addEventListener('change', () => {
            this.loadStatement();
        });

        // PIN Pad
        this.initPinPad();
    }

    switchScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        document.getElementById(screenId).classList.add('active');

        // Update bottom nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.screen === screenId) {
                item.classList.add('active');
            }
        });

        // Update current screen
        this.currentScreen = screenId;

        // Load data for specific screens
        if (screenId === 'statementScreen') {
            this.loadStatement();
        }

        // Close notification panel if open
        document.getElementById('notificationPanel').classList.remove('active');
    }

    toggleBalanceVisibility() {
        const balanceElement = document.getElementById('currentBalance');
        const eyeIcon = document.getElementById('toggleBalance');
        
        this.isBalanceVisible = !this.isBalanceVisible;
        
        if (this.isBalanceVisible) {
            balanceElement.textContent = this.formatCurrency(this.currentBalance);
            eyeIcon.className = 'fas fa-eye';
        } else {
            balanceElement.textContent = '******';
            eyeIcon.className = 'fas fa-eye-slash';
        }
    }

    updateBalanceDisplay() {
        const balanceElement = document.getElementById('currentBalance');
        if (this.isBalanceVisible) {
            balanceElement.textContent = this.formatCurrency(this.currentBalance);
        }
    }

    formatCurrency(amount) {
        return amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    }

    loadRecentTransactions() {
        const container = document.getElementById('transactionsList');
        container.innerHTML = '';

        this.transactions.slice(0, 5).forEach(transaction => {
            const item = document.createElement('div');
            item.className = 'transaction-item';
            
            let iconClass = '';
            let amountClass = '';
            let sign = '';
            
            switch (transaction.type) {
                case 'send':
                    iconClass = 'send';
                    amountClass = 'amount-negative';
                    sign = '-';
                    break;
                case 'receive':
                    iconClass = 'receive';
                    amountClass = 'amount-positive';
                    sign = '+';
                    break;
                case 'cashout':
                    iconClass = 'cashout';
                    amountClass = 'amount-negative';
                    sign = '-';
                    break;
                case 'recharge':
                    iconClass = 'send';
                    amountClass = 'amount-negative';
                    sign = '-';
                    break;
            }

            item.innerHTML = `
                <div class="transaction-icon ${iconClass}">
                    <i class="fas fa-${transaction.type === 'receive' ? 'download' : 'paper-plane'}"></i>
                </div>
                <div class="transaction-details">
                    <div class="transaction-title">${transaction.title}</div>
                    <div class="transaction-meta">${transaction.date} • ${transaction.mobile}</div>
                </div>
                <div class="transaction-amount ${amountClass}">
                    ${sign}৳${transaction.amount.toFixed(2)}
                </div>
            `;

            container.appendChild(item);
        });
    }

    loadNotifications() {
        const container = document.querySelector('.notification-list');
        container.innerHTML = '';

        this.notifications.forEach(notification => {
            const item = document.createElement('div');
            item.className = `notification-item ${notification.read ? 'read' : 'unread'}`;
            
            let icon = '';
            switch (notification.type) {
                case 'offer': icon = 'gift'; break;
                case 'transaction': icon = 'exchange-alt'; break;
                case 'security': icon = 'shield-alt'; break;
                case 'update': icon = 'bell'; break;
            }

            item.innerHTML = `
                <div class="notification-icon">
                    <i class="fas fa-${icon}"></i>
                </div>
                <div class="notification-content">
                    <h4>${notification.title}</h4>
                    <p>${notification.message}</p>
                    <span class="notification-time">${notification.time}</span>
                </div>
            `;

            container.appendChild(item);
        });
    }

    loadStatement() {
        const container = document.getElementById('statementList');
        const period = document.getElementById('filterPeriod').value;
        const type = document.getElementById('filterType').value;
        
        container.innerHTML = '';

        let filteredStatement = [...this.statement];

        // Filter by period
        if (period !== 'all') {
            const days = parseInt(period);
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - days);
            
            filteredStatement = filteredStatement.filter(item => {
                const itemDate = new Date(item.date);
                return itemDate >= cutoffDate;
            });
        }

        // Filter by type
        if (type !== 'all') {
            filteredStatement = filteredStatement.filter(item => item.type === type);
        }

        filteredStatement.forEach(item => {
            const element = document.createElement('div');
            element.className = 'statement-item';
            
            let sign = '';
            let amountClass = '';
            
            if (item.type === 'receive') {
                sign = '+';
                amountClass = 'amount-positive';
            } else {
                sign = '-';
                amountClass = 'amount-negative';
            }

            element.innerHTML = `
                <div class="statement-info">
                    <h4>${item.title}</h4>
                    <p>${item.date} • ${item.time} • ${item.reference}</p>
                </div>
                <div class="statement-amount ${amountClass}">
                    ${sign}৳${item.amount.toFixed(2)}
                </div>
            `;

            container.appendChild(element);
        });
    }

    handleSendMoney() {
        const mobile = document.getElementById('recipientMobile').value;
        const amount = parseFloat(document.getElementById('sendAmount').value);
        const reference = document.getElementById('sendReference').value;
        const pin = document.getElementById('sendPin').value;

        // Validation
        if (!this.validateMobile(mobile)) {
            this.showToast('Please enter a valid mobile number', 'error');
            return;
        }

        if (!amount || amount < 10 || amount > 50000) {
            this.showToast('Amount must be between ৳10 and ৳50,000', 'error');
            return;
        }

        if (amount > this.currentBalance) {
            this.showToast('Insufficient balance', 'error');
            return;
        }

        if (pin !== this.userPin) {
            this.showToast('Invalid PIN', 'error');
            return;
        }

        // Set pending transaction
        this.pendingTransaction = {
            type: 'send',
            recipient: mobile,
            amount: amount,
            reference: reference || 'Money Transfer'
        };

        // Show confirmation modal
        this.showConfirmationModal();
    }

    handleAddMoney() {
        const amount = parseFloat(document.getElementById('addAmount').value);
        const method = document.querySelector('input[name="paymentMethod"]:checked').value;

        if (!amount || amount < 100 || amount > 50000) {
            this.showToast('Amount must be between ৳100 and ৳50,000', 'error');
            return;
        }

        this.pendingTransaction = {
            type: 'add',
            amount: amount,
            method: method
        };

        this.showConfirmationModal();
    }

    handleCashOut() {
        const agent = document.getElementById('agentNumber').value;
        const amount = parseFloat(document.getElementById('cashoutAmount').value);
        const pin = document.getElementById('cashoutPin').value;

        if (!this.validateMobile(agent)) {
            this.showToast('Please enter a valid agent number', 'error');
            return;
        }

        if (!amount || amount < 100 || amount > 25000) {
            this.showToast('Amount must be between ৳100 and ৳25,000', 'error');
            return;
        }

        if (amount > this.currentBalance) {
            this.showToast('Insufficient balance', 'error');
            return;
        }

        const fee = amount * 0.0185;
        const total = amount + fee;

        if (total > this.currentBalance) {
            this.showToast(`Insufficient balance (including fee: ৳${fee.toFixed(2)})`, 'error');
            return;
        }

        if (pin !== this.userPin) {
            this.showToast('Invalid PIN', 'error');
            return;
        }

        this.pendingTransaction = {
            type: 'cashout',
            agent: agent,
            amount: amount,
            fee: fee,
            total: total
        };

        this.showConfirmationModal();
    }

    handleMobileRecharge() {
        const mobile = document.getElementById('rechargeNumber').value;
        const amount = parseFloat(document.getElementById('rechargeAmount').value);
        const operator = document.querySelector('.operator-option.active').dataset.operator;

        if (!this.validateMobile(mobile)) {
            this.showToast('Please enter a valid mobile number', 'error');
            return;
        }

        if (!amount || amount < 10 || amount > 1000) {
            this.showToast('Amount must be between ৳10 and ৳1,000', 'error');
            return;
        }

        if (amount > this.currentBalance) {
            this.showToast('Insufficient balance', 'error');
            return;
        }

        this.pendingTransaction = {
            type: 'recharge',
            mobile: mobile,
            amount: amount,
            operator: operator
        };

        this.showConfirmationModal();
    }

    validateMobile(mobile) {
        return /^01[3-9]\d{8}$/.test(mobile);
    }

    showConfirmationModal() {
        if (!this.pendingTransaction) return;

        const modal = document.getElementById('confirmationModal');
        const title = document.getElementById('modalTitle');
        const details = document.getElementById('modalDetails');

        let detailsHTML = '';

        switch (this.pendingTransaction.type) {
            case 'send':
                title.textContent = 'Confirm Money Transfer';
                detailsHTML = `
                    <div class="confirmation-details">
                        <div class="detail-row">
                            <span>Recipient:</span>
                            <strong>${this.pendingTransaction.recipient}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Amount:</span>
                            <strong class="amount-negative">-৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Reference:</span>
                            <span>${this.pendingTransaction.reference}</span>
                        </div>
                        <div class="detail-row">
                            <span>Fee:</span>
                            <span>৳0.00</span>
                        </div>
                        <div class="detail-row total">
                            <span>Total:</span>
                            <strong class="amount-negative">-৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                    </div>
                `;
                break;

            case 'add':
                title.textContent = 'Confirm Add Money';
                detailsHTML = `
                    <div class="confirmation-details">
                        <div class="detail-row">
                            <span>Method:</span>
                            <strong>${this.pendingTransaction.method.toUpperCase()}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Amount:</span>
                            <strong class="amount-positive">+৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Fee:</span>
                            <span>৳0.00</span>
                        </div>
                        <div class="detail-row total">
                            <span>Total:</span>
                            <strong class="amount-positive">+৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                    </div>
                `;
                break;

            case 'cashout':
                title.textContent = 'Confirm Cash Out';
                detailsHTML = `
                    <div class="confirmation-details">
                        <div class="detail-row">
                            <span>Agent:</span>
                            <strong>${this.pendingTransaction.agent}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Amount:</span>
                            <strong>৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Cash Out Fee (1.85%):</span>
                            <span class="amount-negative">-৳${this.pendingTransaction.fee.toFixed(2)}</span>
                        </div>
                        <div class="detail-row total">
                            <span>Total Deduction:</span>
                            <strong class="amount-negative">-৳${this.pendingTransaction.total.toFixed(2)}</strong>
                        </div>
                    </div>
                `;
                break;

            case 'recharge':
                title.textContent = 'Confirm Mobile Recharge';
                detailsHTML = `
                    <div class="confirmation-details">
                        <div class="detail-row">
                            <span>Operator:</span>
                            <strong>${this.pendingTransaction.operator.toUpperCase()}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Number:</span>
                            <strong>${this.pendingTransaction.mobile}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Amount:</span>
                            <strong class="amount-negative">-৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                        <div class="detail-row">
                            <span>Fee:</span>
                            <span>৳0.00</span>
                        </div>
                        <div class="detail-row total">
                            <span>Total:</span>
                            <strong class="amount-negative">-৳${this.pendingTransaction.amount.toFixed(2)}</strong>
                        </div>
                    </div>
                `;
                break;
        }

        details.innerHTML = detailsHTML;
        modal.classList.add('active');
    }

    hideModal() {
        document.getElementById('confirmationModal').classList.remove('active');
        this.pendingTransaction = null;
    }

    executePendingTransaction() {
        if (!this.pendingTransaction) return;

        let success = false;
        let message = '';

        switch (this.pendingTransaction.type) {
            case 'send':
                if (this.currentBalance >= this.pendingTransaction.amount) {
                    this.currentBalance -= this.pendingTransaction.amount;
                    
                    // Add to transactions
                    this.transactions.unshift({
                        id: Date.now(),
                        type: 'send',
                        title: 'Send Money',
                        mobile: this.pendingTransaction.recipient,
                        amount: this.pendingTransaction.amount,
                        date: new Date().toISOString().split('T')[0],
                        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                        status: 'completed'
                    });

                    // Add to statement
                    this.statement.unshift({
                        id: Date.now(),
                        type: 'send',
                        title: 'Send Money',
                        amount: this.pendingTransaction.amount,
                        date: new Date().toISOString().split('T')[0],
                        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                        status: 'completed',
                        reference: this.pendingTransaction.reference
                    });

                    success = true;
                    message = `৳${this.pendingTransaction.amount.toFixed(2)} sent to ${this.pendingTransaction.recipient}`;
                } else {
                    message = 'Insufficient balance';
                }
                break;

            case 'add':
                this.currentBalance += this.pendingTransaction.amount;
                
                this.statement.unshift({
                    id: Date.now(),
                    type: 'receive',
                    title: 'Add Money',
                    amount: this.pendingTransaction.amount,
                    date: new Date().toISOString().split('T')[0],
                    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                    status: 'completed',
                    reference: `Added via ${this.pendingTransaction.method}`
                });

                success = true;
                message = `৳${this.pendingTransaction.amount.toFixed(2)} added successfully`;
                break;

            case 'cashout':
                if (this.currentBalance >= this.pendingTransaction.total) {
                    this.currentBalance -= this.pendingTransaction.total;
                    
                    this.transactions.unshift({
                        id: Date.now(),
                        type: 'cashout',
                        title: 'Cash Out',
                        mobile: this.pendingTransaction.agent,
                        amount: this.pendingTransaction.amount,
                        date: new Date().toISOString().split('T')[0],
                        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                        status: 'completed'
                    });

                    this.statement.unshift({
                        id: Date.now(),
                        type: 'cashout',
                        title: 'Cash Out',
                        amount: this.pendingTransaction.total,
                        date: new Date().toISOString().split('T')[0],
                        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                        status: 'completed',
                        reference: `Cash out via agent ${this.pendingTransaction.agent}`
                    });

                    success = true;
                    message = `Cash out successful. Fee: ৳${this.pendingTransaction.fee.toFixed(2)}`;
                } else {
                    message = 'Insufficient balance';
                }
                break;

            case 'recharge':
                if (this.currentBalance >= this.pendingTransaction.amount) {
                    this.currentBalance -= this.pendingTransaction.amount;
                    
                    this.transactions.unshift({
                        id: Date.now(),
                        type: 'recharge',
                        title: 'Mobile Recharge',
                        mobile: this.pendingTransaction.mobile,
                        amount: this.pendingTransaction.amount,
                        date: new Date().toISOString().split('T')[0],
                        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                        status: 'completed'
                    });

                    this.statement.unshift({
                        id: Date.now(),
                        type: 'recharge',
                        title: 'Mobile Recharge',
                        amount: this.pendingTransaction.amount,
                        date: new Date().toISOString().split('T')[0],
                        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                        status: 'completed',
                        reference: `Recharge for ${this.pendingTransaction.mobile}`
                    });

                    success = true;
                    message = `Recharge successful for ${this.pendingTransaction.mobile}`;
                } else {
                    message = 'Insufficient balance';
                }
                break;
        }

        if (success) {
            this.showToast(message, 'success');
            this.updateBalanceDisplay();
            this.loadRecentTransactions();
            this.saveData();
        } else {
            this.showToast(message, 'error');
        }

        this.hideModal();
        this.switchScreen('dashboardScreen');
        
        // Clear form fields
        this.clearFormFields();
    }

    clearFormFields() {
        // Clear all form fields
        document.querySelectorAll('input').forEach(input => {
            if (input.type !== 'radio') {
                input.value = '';
            }
        });
    }

    togglePasswordVisibility(fieldId) {
        const field = document.getElementById(fieldId);
        const toggleBtn = document.getElementById(`toggle${fieldId.charAt(0).toUpperCase() + fieldId.slice(1)}`);
        
        if (field.type === 'password') {
            field.type = 'text';
            toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            field.type = 'password';
            toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        }
    }

    toggleNotificationPanel() {
        const panel = document.getElementById('notificationPanel');
        panel.classList.toggle('active');
    }

    initPinPad() {
        const pinModal = document.getElementById('pinModal');
        const pinKeys = document.querySelectorAll('.pin-key[data-key]');
        const pinBackspace = document.getElementById('pinBackspace');
        const closePin = document.querySelector('.close-pin');
        const pinDots = document.querySelectorAll('.pin-dot');

        pinKeys.forEach(key => {
            key.addEventListener('click', (e) => {
                if (this.currentPinInput.length < 4) {
                    this.currentPinInput += e.currentTarget.dataset.key;
                    this.updatePinDisplay();
                    
                    if (this.currentPinInput.length === 4) {
                        // PIN entered, validate
                        setTimeout(() => {
                            if (this.currentPinInput === this.userPin) {
                                this.showToast('PIN verified successfully', 'success');
                                pinModal.classList.remove('active');
                                this.currentPinInput = '';
                                this.updatePinDisplay();
                            } else {
                                this.showToast('Invalid PIN', 'error');
                                this.currentPinInput = '';
                                this.updatePinDisplay();
                            }
                        }, 300);
                    }
                }
            });
        });

        pinBackspace.addEventListener('click', () => {
            if (this.currentPinInput.length > 0) {
                this.currentPinInput = this.currentPinInput.slice(0, -1);
                this.updatePinDisplay();
            }
        });

        closePin.addEventListener('click', () => {
            pinModal.classList.remove('active');
            this.currentPinInput = '';
            this.updatePinDisplay();
        });

        function updatePinDisplay() {
            pinDots.forEach((dot, index) => {
                if (index < this.currentPinInput.length) {
                    dot.classList.add('filled');
                } else {
                    dot.classList.remove('filled');
                }
            });
        }

        this.updatePinDisplay = updatePinDisplay.bind(this);
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MobileMoneyApp();
});