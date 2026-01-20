/**
 * Financial Dashboard Demo Data
 * Comprehensive dataset for showcasing CRUD functionality
 */

// Helper function to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Helper to get date string relative to today
const getRelativeDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
};

// ============================================
// ACCOUNTS DATA
// ============================================
export const accounts = [
    {
        id: 'acc_001',
        name: 'Main Checking',
        type: 'checking',
        institution: 'Chase Bank',
        balance: 12450.75,
        currency: 'USD',
        color: '#3B82F6',
        isActive: true,
        createdAt: '2024-01-15'
    },
    {
        id: 'acc_002',
        name: 'High-Yield Savings',
        type: 'savings',
        institution: 'Marcus by Goldman Sachs',
        balance: 45000.00,
        currency: 'USD',
        color: '#10B981',
        isActive: true,
        createdAt: '2024-02-01'
    },
    {
        id: 'acc_003',
        name: 'Travel Rewards Card',
        type: 'credit',
        institution: 'American Express',
        balance: -2340.50,
        currency: 'USD',
        color: '#8B5CF6',
        isActive: true,
        createdAt: '2024-01-20'
    },
    {
        id: 'acc_004',
        name: 'Investment Portfolio',
        type: 'investment',
        institution: 'Fidelity',
        balance: 78500.25,
        currency: 'USD',
        color: '#F59E0B',
        isActive: true,
        createdAt: '2023-06-01'
    },
    {
        id: 'acc_005',
        name: 'Emergency Fund',
        type: 'savings',
        institution: 'Ally Bank',
        balance: 15000.00,
        currency: 'USD',
        color: '#EF4444',
        isActive: true,
        createdAt: '2023-12-01'
    }
];

// ============================================
// CATEGORIES DATA
// ============================================
export const categories = [
    // Income Categories
    { id: 'cat_001', name: 'Salary', type: 'income', icon: '💼', color: '#10B981' },
    { id: 'cat_002', name: 'Freelance', type: 'income', icon: '💻', color: '#3B82F6' },
    { id: 'cat_003', name: 'Investments', type: 'income', icon: '📈', color: '#8B5CF6' },
    { id: 'cat_004', name: 'Gifts', type: 'income', icon: '🎁', color: '#EC4899' },
    { id: 'cat_005', name: 'Other Income', type: 'income', icon: '💰', color: '#6B7280' },

    // Expense Categories
    { id: 'cat_101', name: 'Housing', type: 'expense', icon: '🏠', color: '#3B82F6' },
    { id: 'cat_102', name: 'Transportation', type: 'expense', icon: '🚗', color: '#8B5CF6' },
    { id: 'cat_103', name: 'Food & Dining', type: 'expense', icon: '🍽️', color: '#F59E0B' },
    { id: 'cat_104', name: 'Utilities', type: 'expense', icon: '💡', color: '#10B981' },
    { id: 'cat_105', name: 'Healthcare', type: 'expense', icon: '🏥', color: '#EF4444' },
    { id: 'cat_106', name: 'Entertainment', type: 'expense', icon: '🎬', color: '#EC4899' },
    { id: 'cat_107', name: 'Shopping', type: 'expense', icon: '🛍️', color: '#F97316' },
    { id: 'cat_108', name: 'Personal Care', type: 'expense', icon: '💅', color: '#14B8A6' },
    { id: 'cat_109', name: 'Education', type: 'expense', icon: '📚', color: '#6366F1' },
    { id: 'cat_110', name: 'Travel', type: 'expense', icon: '✈️', color: '#0EA5E9' },
    { id: 'cat_111', name: 'Subscriptions', type: 'expense', icon: '📱', color: '#A855F7' },
    { id: 'cat_112', name: 'Insurance', type: 'expense', icon: '🛡️', color: '#64748B' },
    { id: 'cat_113', name: 'Taxes', type: 'expense', icon: '📋', color: '#DC2626' },
    { id: 'cat_114', name: 'Gifts & Donations', type: 'expense', icon: '🎀', color: '#DB2777' },
    { id: 'cat_115', name: 'Other Expenses', type: 'expense', icon: '📦', color: '#6B7280' }
];

// ============================================
// TRANSACTIONS DATA
// ============================================
export const transactions = [
    // Recent transactions (last 7 days)
    {
        id: generateId(),
        date: getRelativeDate(0),
        description: 'Netflix Subscription',
        amount: -15.99,
        categoryId: 'cat_111',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly streaming subscription'
    },
    {
        id: generateId(),
        date: getRelativeDate(0),
        description: 'Morning Coffee - Starbucks',
        amount: -6.75,
        categoryId: 'cat_103',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: ''
    },
    {
        id: generateId(),
        date: getRelativeDate(1),
        description: 'Salary Deposit',
        amount: 5500.00,
        categoryId: 'cat_001',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Bi-weekly paycheck'
    },
    {
        id: generateId(),
        date: getRelativeDate(1),
        description: 'Grocery Shopping - Whole Foods',
        amount: -156.42,
        categoryId: 'cat_103',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Weekly groceries'
    },
    {
        id: generateId(),
        date: getRelativeDate(2),
        description: 'Electric Bill',
        amount: -145.00,
        categoryId: 'cat_104',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'January electric bill'
    },
    {
        id: generateId(),
        date: getRelativeDate(2),
        description: 'Uber Ride',
        amount: -24.50,
        categoryId: 'cat_102',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Airport pickup'
    },
    {
        id: generateId(),
        date: getRelativeDate(3),
        description: 'Freelance Project Payment',
        amount: 1500.00,
        categoryId: 'cat_002',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Website redesign project'
    },
    {
        id: generateId(),
        date: getRelativeDate(3),
        description: 'Gym Membership',
        amount: -49.99,
        categoryId: 'cat_108',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly fitness membership'
    },
    {
        id: generateId(),
        date: getRelativeDate(4),
        description: 'Amazon Purchase',
        amount: -89.99,
        categoryId: 'cat_107',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Wireless headphones'
    },
    {
        id: generateId(),
        date: getRelativeDate(4),
        description: 'Restaurant - Italian Place',
        amount: -65.00,
        categoryId: 'cat_103',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Dinner with friends'
    },
    {
        id: generateId(),
        date: getRelativeDate(5),
        description: 'Rent Payment',
        amount: -2200.00,
        categoryId: 'cat_101',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly rent'
    },
    {
        id: generateId(),
        date: getRelativeDate(5),
        description: 'Spotify Premium',
        amount: -10.99,
        categoryId: 'cat_111',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Music streaming'
    },
    {
        id: generateId(),
        date: getRelativeDate(6),
        description: 'Gas Station',
        amount: -52.00,
        categoryId: 'cat_102',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Full tank'
    },
    {
        id: generateId(),
        date: getRelativeDate(6),
        description: 'Health Insurance',
        amount: -350.00,
        categoryId: 'cat_112',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly premium'
    },

    // Last 2 weeks
    {
        id: generateId(),
        date: getRelativeDate(8),
        description: 'Car Insurance',
        amount: -125.00,
        categoryId: 'cat_112',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly auto insurance'
    },
    {
        id: generateId(),
        date: getRelativeDate(9),
        description: 'Internet Bill',
        amount: -79.99,
        categoryId: 'cat_104',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Fiber internet service'
    },
    {
        id: generateId(),
        date: getRelativeDate(10),
        description: 'Dividend Payment',
        amount: 245.50,
        categoryId: 'cat_003',
        accountId: 'acc_004',
        type: 'income',
        status: 'completed',
        notes: 'Quarterly dividends'
    },
    {
        id: generateId(),
        date: getRelativeDate(11),
        description: 'Movie Tickets',
        amount: -32.00,
        categoryId: 'cat_106',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Weekend movie'
    },
    {
        id: generateId(),
        date: getRelativeDate(12),
        description: 'Phone Bill',
        amount: -85.00,
        categoryId: 'cat_104',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly mobile plan'
    },
    {
        id: generateId(),
        date: getRelativeDate(13),
        description: 'Online Course',
        amount: -199.00,
        categoryId: 'cat_109',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Vue.js masterclass'
    },
    {
        id: generateId(),
        date: getRelativeDate(14),
        description: 'Birthday Gift for Mom',
        amount: -75.00,
        categoryId: 'cat_114',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Birthday present'
    },

    // Last month
    {
        id: generateId(),
        date: getRelativeDate(16),
        description: 'Salary Deposit',
        amount: 5500.00,
        categoryId: 'cat_001',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Bi-weekly paycheck'
    },
    {
        id: generateId(),
        date: getRelativeDate(18),
        description: 'Costco Shopping',
        amount: -245.67,
        categoryId: 'cat_103',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly bulk shopping'
    },
    {
        id: generateId(),
        date: getRelativeDate(20),
        description: 'Dentist Visit',
        amount: -150.00,
        categoryId: 'cat_105',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Regular checkup'
    },
    {
        id: generateId(),
        date: getRelativeDate(22),
        description: 'Flight Tickets',
        amount: -450.00,
        categoryId: 'cat_110',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Spring break trip'
    },
    {
        id: generateId(),
        date: getRelativeDate(25),
        description: 'Pet Supplies',
        amount: -67.50,
        categoryId: 'cat_115',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Dog food and treats'
    },
    {
        id: generateId(),
        date: getRelativeDate(28),
        description: 'Home Decor',
        amount: -189.00,
        categoryId: 'cat_107',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Living room lamp'
    },
    {
        id: generateId(),
        date: getRelativeDate(30),
        description: 'Salary Deposit',
        amount: 5500.00,
        categoryId: 'cat_001',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Bi-weekly paycheck'
    },

    // Older transactions
    {
        id: generateId(),
        date: getRelativeDate(32),
        description: 'Tax Refund',
        amount: 2340.00,
        categoryId: 'cat_005',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Federal tax refund'
    },
    {
        id: generateId(),
        date: getRelativeDate(35),
        description: 'Annual Software License',
        amount: -299.00,
        categoryId: 'cat_111',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Adobe Creative Cloud'
    },
    {
        id: generateId(),
        date: getRelativeDate(38),
        description: 'Concert Tickets',
        amount: -180.00,
        categoryId: 'cat_106',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Weekend concert'
    },
    {
        id: generateId(),
        date: getRelativeDate(40),
        description: 'Car Maintenance',
        amount: -325.00,
        categoryId: 'cat_102',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Oil change and tire rotation'
    },
    {
        id: generateId(),
        date: getRelativeDate(42),
        description: 'Charitable Donation',
        amount: -100.00,
        categoryId: 'cat_114',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Red Cross donation'
    },
    {
        id: generateId(),
        date: getRelativeDate(45),
        description: 'Freelance Consulting',
        amount: 800.00,
        categoryId: 'cat_002',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Tech consulting session'
    },
    {
        id: generateId(),
        date: getRelativeDate(48),
        description: 'New Shoes',
        amount: -129.00,
        categoryId: 'cat_107',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Running shoes'
    },
    {
        id: generateId(),
        date: getRelativeDate(50),
        description: 'Water Bill',
        amount: -45.00,
        categoryId: 'cat_104',
        accountId: 'acc_001',
        type: 'expense',
        status: 'completed',
        notes: 'Monthly water utility'
    },
    {
        id: generateId(),
        date: getRelativeDate(52),
        description: 'Pharmacy',
        amount: -32.50,
        categoryId: 'cat_105',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Prescription medication'
    },
    {
        id: generateId(),
        date: getRelativeDate(55),
        description: 'Birthday Money from Grandma',
        amount: 200.00,
        categoryId: 'cat_004',
        accountId: 'acc_001',
        type: 'income',
        status: 'completed',
        notes: 'Birthday gift'
    },
    {
        id: generateId(),
        date: getRelativeDate(58),
        description: 'Haircut',
        amount: -45.00,
        categoryId: 'cat_108',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Regular haircut'
    },
    {
        id: generateId(),
        date: getRelativeDate(60),
        description: 'Books',
        amount: -56.00,
        categoryId: 'cat_109',
        accountId: 'acc_003',
        type: 'expense',
        status: 'completed',
        notes: 'Programming books'
    }
];

// ============================================
// BUDGETS DATA
// ============================================
export const budgets = [
    {
        id: 'bud_001',
        categoryId: 'cat_101',
        name: 'Housing',
        limit: 2500.00,
        spent: 2200.00,
        period: 'monthly',
        color: '#3B82F6'
    },
    {
        id: 'bud_002',
        categoryId: 'cat_103',
        name: 'Food & Dining',
        limit: 600.00,
        spent: 467.17,
        period: 'monthly',
        color: '#F59E0B'
    },
    {
        id: 'bud_003',
        categoryId: 'cat_102',
        name: 'Transportation',
        limit: 400.00,
        spent: 376.50,
        period: 'monthly',
        color: '#8B5CF6'
    },
    {
        id: 'bud_004',
        categoryId: 'cat_106',
        name: 'Entertainment',
        limit: 200.00,
        spent: 212.00,
        period: 'monthly',
        color: '#EC4899'
    },
    {
        id: 'bud_005',
        categoryId: 'cat_107',
        name: 'Shopping',
        limit: 300.00,
        spent: 278.99,
        period: 'monthly',
        color: '#F97316'
    },
    {
        id: 'bud_006',
        categoryId: 'cat_104',
        name: 'Utilities',
        limit: 350.00,
        spent: 309.99,
        period: 'monthly',
        color: '#10B981'
    },
    {
        id: 'bud_007',
        categoryId: 'cat_111',
        name: 'Subscriptions',
        limit: 100.00,
        spent: 26.98,
        period: 'monthly',
        color: '#A855F7'
    },
    {
        id: 'bud_008',
        categoryId: 'cat_105',
        name: 'Healthcare',
        limit: 200.00,
        spent: 182.50,
        period: 'monthly',
        color: '#EF4444'
    }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================
export const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
};

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(date);
};

export const getCategoryById = (categoryId) => {
    return categories.find(cat => cat.id === categoryId);
};

export const getAccountById = (accountId) => {
    return accounts.find(acc => acc.id === accountId);
};

export { generateId };
