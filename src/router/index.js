/**
 * Vue Router Configuration
 */

import { createRouter, createWebHistory } from 'vue-router';

import DashboardView from '../views/DashboardView.vue';
import TransactionsView from '../views/TransactionsView.vue';
import AccountsView from '../views/AccountsView.vue';
import CategoriesView from '../views/CategoriesView.vue';
import BudgetsView from '../views/BudgetsView.vue';

const routes = [
    {
        path: '/',
        name: 'Dashboard',
        component: DashboardView,
        meta: { title: 'Dashboard' }
    },
    {
        path: '/transactions',
        name: 'Transactions',
        component: TransactionsView,
        meta: { title: 'Transactions' }
    },
    {
        path: '/accounts',
        name: 'Accounts',
        component: AccountsView,
        meta: { title: 'Accounts' }
    },
    {
        path: '/categories',
        name: 'Categories',
        component: CategoriesView,
        meta: { title: 'Categories' }
    },
    {
        path: '/budgets',
        name: 'Budgets',
        component: BudgetsView,
        meta: { title: 'Budgets' }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// Update document title on navigation
router.beforeEach((to, from, next) => {
    document.title = `${to.meta.title || 'Dashboard'} | Finance Dashboard`;
    next();
});

export default router;
