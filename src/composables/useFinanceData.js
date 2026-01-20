/**
 * useFinanceData Composable
 * Provides reactive state management for financial data with CRUD operations
 */

import { ref, computed, watch } from 'vue';
import {
    transactions as demoTransactions,
    accounts as demoAccounts,
    categories as demoCategories,
    budgets as demoBudgets,
    generateId,
    getCategoryById,
    getAccountById
} from '../data/demoData.js';

// Storage keys
const STORAGE_KEYS = {
    TRANSACTIONS: 'finance_transactions',
    ACCOUNTS: 'finance_accounts',
    CATEGORIES: 'finance_categories',
    BUDGETS: 'finance_budgets'
};

// Load data from localStorage or use demo data
const loadFromStorage = (key, defaultData) => {
    try {
        const stored = localStorage.getItem(key);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.warn(`Failed to load ${key} from localStorage:`, e);
    }
    return [...defaultData];
};

// Save data to localStorage
const saveToStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.warn(`Failed to save ${key} to localStorage:`, e);
    }
};

// Create singleton state
const transactions = ref(loadFromStorage(STORAGE_KEYS.TRANSACTIONS, demoTransactions));
const accounts = ref(loadFromStorage(STORAGE_KEYS.ACCOUNTS, demoAccounts));
const categories = ref(loadFromStorage(STORAGE_KEYS.CATEGORIES, demoCategories));
const budgets = ref(loadFromStorage(STORAGE_KEYS.BUDGETS, demoBudgets));

// Watch for changes and persist to localStorage
watch(transactions, (newVal) => saveToStorage(STORAGE_KEYS.TRANSACTIONS, newVal), { deep: true });
watch(accounts, (newVal) => saveToStorage(STORAGE_KEYS.ACCOUNTS, newVal), { deep: true });
watch(categories, (newVal) => saveToStorage(STORAGE_KEYS.CATEGORIES, newVal), { deep: true });
watch(budgets, (newVal) => saveToStorage(STORAGE_KEYS.BUDGETS, newVal), { deep: true });

export function useFinanceData() {
    // ============================================
    // COMPUTED STATISTICS
    // ============================================

    const totalBalance = computed(() => {
        return accounts.value.reduce((sum, acc) => sum + acc.balance, 0);
    });

    const totalIncome = computed(() => {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        return transactions.value
            .filter(t => t.type === 'income' && new Date(t.date) >= thirtyDaysAgo)
            .reduce((sum, t) => sum + t.amount, 0);
    });

    const totalExpenses = computed(() => {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        return transactions.value
            .filter(t => t.type === 'expense' && new Date(t.date) >= thirtyDaysAgo)
            .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    });

    const savingsRate = computed(() => {
        if (totalIncome.value === 0) return 0;
        return ((totalIncome.value - totalExpenses.value) / totalIncome.value) * 100;
    });

    const recentTransactions = computed(() => {
        return [...transactions.value]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 10);
    });

    const incomeCategories = computed(() => {
        return categories.value.filter(c => c.type === 'income');
    });

    const expenseCategories = computed(() => {
        return categories.value.filter(c => c.type === 'expense');
    });

    // ============================================
    // TRANSACTION CRUD
    // ============================================

    const addTransaction = (transaction) => {
        const newTransaction = {
            ...transaction,
            id: generateId(),
            status: 'completed'
        };
        transactions.value.unshift(newTransaction);
        return newTransaction;
    };

    const updateTransaction = (id, updates) => {
        const index = transactions.value.findIndex(t => t.id === id);
        if (index !== -1) {
            transactions.value[index] = { ...transactions.value[index], ...updates };
            return transactions.value[index];
        }
        return null;
    };

    const deleteTransaction = (id) => {
        const index = transactions.value.findIndex(t => t.id === id);
        if (index !== -1) {
            transactions.value.splice(index, 1);
            return true;
        }
        return false;
    };

    const getTransactionWithDetails = (transaction) => {
        return {
            ...transaction,
            category: getCategoryById(transaction.categoryId),
            account: getAccountById(transaction.accountId)
        };
    };

    // ============================================
    // ACCOUNT CRUD
    // ============================================

    const addAccount = (account) => {
        const newAccount = {
            ...account,
            id: generateId(),
            createdAt: new Date().toISOString().split('T')[0],
            isActive: true
        };
        accounts.value.push(newAccount);
        return newAccount;
    };

    const updateAccount = (id, updates) => {
        const index = accounts.value.findIndex(a => a.id === id);
        if (index !== -1) {
            accounts.value[index] = { ...accounts.value[index], ...updates };
            return accounts.value[index];
        }
        return null;
    };

    const deleteAccount = (id) => {
        const index = accounts.value.findIndex(a => a.id === id);
        if (index !== -1) {
            accounts.value.splice(index, 1);
            return true;
        }
        return false;
    };

    // ============================================
    // CATEGORY CRUD
    // ============================================

    const addCategory = (category) => {
        const newCategory = {
            ...category,
            id: generateId()
        };
        categories.value.push(newCategory);
        return newCategory;
    };

    const updateCategory = (id, updates) => {
        const index = categories.value.findIndex(c => c.id === id);
        if (index !== -1) {
            categories.value[index] = { ...categories.value[index], ...updates };
            return categories.value[index];
        }
        return null;
    };

    const deleteCategory = (id) => {
        const index = categories.value.findIndex(c => c.id === id);
        if (index !== -1) {
            categories.value.splice(index, 1);
            return true;
        }
        return false;
    };

    // ============================================
    // BUDGET CRUD
    // ============================================

    const addBudget = (budget) => {
        const newBudget = {
            ...budget,
            id: generateId(),
            spent: 0
        };
        budgets.value.push(newBudget);
        return newBudget;
    };

    const updateBudget = (id, updates) => {
        const index = budgets.value.findIndex(b => b.id === id);
        if (index !== -1) {
            budgets.value[index] = { ...budgets.value[index], ...updates };
            return budgets.value[index];
        }
        return null;
    };

    const deleteBudget = (id) => {
        const index = budgets.value.findIndex(b => b.id === id);
        if (index !== -1) {
            budgets.value.splice(index, 1);
            return true;
        }
        return false;
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    const resetToDefaults = () => {
        transactions.value = [...demoTransactions];
        accounts.value = [...demoAccounts];
        categories.value = [...demoCategories];
        budgets.value = [...demoBudgets];
    };

    return {
        // State
        transactions,
        accounts,
        categories,
        budgets,

        // Computed
        totalBalance,
        totalIncome,
        totalExpenses,
        savingsRate,
        recentTransactions,
        incomeCategories,
        expenseCategories,

        // Transaction CRUD
        addTransaction,
        updateTransaction,
        deleteTransaction,
        getTransactionWithDetails,

        // Account CRUD
        addAccount,
        updateAccount,
        deleteAccount,

        // Category CRUD
        addCategory,
        updateCategory,
        deleteCategory,

        // Budget CRUD
        addBudget,
        updateBudget,
        deleteBudget,

        // Utilities
        resetToDefaults,
        getCategoryById,
        getAccountById
    };
}
