<template>
  <div class="dashboard-view">
    <header class="page-header">
      <div>
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Overview of your financial health</p>
      </div>
      <div class="header-date">
        {{ formattedDate }}
      </div>
    </header>

    <!-- Summary Cards -->
    <section class="summary-cards">
      <DashboardCard
        label="Total Balance"
        :value="totalBalance"
        icon="💰"
        iconBg="linear-gradient(135deg, #3B82F6, #1D4ED8)"
        trend="+12.5%"
        trendDirection="up"
      />
      <DashboardCard
        label="Monthly Income"
        :value="totalIncome"
        icon="📈"
        iconBg="linear-gradient(135deg, #10B981, #059669)"
        variant="success"
        trend="+8.2%"
        trendDirection="up"
      />
      <DashboardCard
        label="Monthly Expenses"
        :value="totalExpenses"
        icon="💸"
        iconBg="linear-gradient(135deg, #EF4444, #DC2626)"
        variant="danger"
        trend="-3.1%"
        trendDirection="down"
      />
      <DashboardCard
        label="Savings Rate"
        :value="savingsRate"
        format="percent"
        icon="🎯"
        iconBg="linear-gradient(135deg, #8B5CF6, #7C3AED)"
        trend="+5.4%"
        trendDirection="up"
      />
    </section>

    <!-- Accounts Overview -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Accounts</h2>
        <router-link to="/accounts" class="btn btn-ghost btn-sm">
          View All →
        </router-link>
      </div>
      <div class="accounts-grid">
        <div 
          v-for="account in accounts" 
          :key="account.id"
          class="account-card"
        >
          <div class="account-header">
            <div class="account-icon" :style="{ background: account.color }">
              {{ getAccountIcon(account.type) }}
            </div>
            <span class="account-type badge" :class="getAccountBadge(account.type)">
              {{ account.type }}
            </span>
          </div>
          <h3 class="account-name">{{ account.name }}</h3>
          <p class="account-institution">{{ account.institution }}</p>
          <p 
            class="account-balance"
            :class="{ 'text-danger': account.balance < 0 }"
          >
            {{ formatCurrency(account.balance) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Recent Transactions -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Recent Transactions</h2>
        <router-link to="/transactions" class="btn btn-ghost btn-sm">
          View All →
        </router-link>
      </div>
      <div class="transactions-list">
        <div 
          v-for="transaction in recentTransactions" 
          :key="transaction.id"
          class="transaction-item"
        >
          <div class="transaction-icon" :style="{ background: getCategory(transaction.categoryId)?.color + '20' }">
            {{ getCategory(transaction.categoryId)?.icon || '💳' }}
          </div>
          <div class="transaction-details">
            <p class="transaction-name">{{ transaction.description }}</p>
            <p class="transaction-meta">
              {{ getCategory(transaction.categoryId)?.name }} • {{ formatDate(transaction.date) }}
            </p>
          </div>
          <p 
            class="transaction-amount"
            :class="transaction.amount >= 0 ? 'amount-positive' : 'amount-negative'"
          >
            {{ formatCurrency(transaction.amount) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Budget Progress -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Budget Progress</h2>
        <router-link to="/budgets" class="btn btn-ghost btn-sm">
          View All →
        </router-link>
      </div>
      <div class="budgets-grid">
        <div 
          v-for="budget in budgets.slice(0, 4)" 
          :key="budget.id"
          class="budget-card"
        >
          <div class="budget-header">
            <span class="budget-name">{{ budget.name }}</span>
            <span class="budget-values">
              {{ formatCurrency(budget.spent) }} / {{ formatCurrency(budget.limit) }}
            </span>
          </div>
          <div class="progress-bar">
            <div 
              class="progress-fill"
              :class="getProgressClass(budget)"
              :style="{ width: getProgressWidth(budget) }"
            ></div>
          </div>
          <p class="budget-remaining" :class="{ 'text-danger': budget.spent > budget.limit }">
            {{ budget.spent > budget.limit ? 'Over budget by' : 'Remaining:' }}
            {{ formatCurrency(Math.abs(budget.limit - budget.spent)) }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import DashboardCard from '../components/DashboardCard.vue';
import { useFinanceData } from '../composables/useFinanceData.js';
import { formatCurrency, formatDate, getCategoryById } from '../data/demoData.js';

const {
  accounts,
  budgets,
  totalBalance,
  totalIncome,
  totalExpenses,
  savingsRate,
  recentTransactions
} = useFinanceData();

const formattedDate = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

const getCategory = (categoryId) => getCategoryById(categoryId);

const getAccountIcon = (type) => {
  const icons = {
    checking: '🏦',
    savings: '💰',
    credit: '💳',
    investment: '📊'
  };
  return icons[type] || '🏦';
};

const getAccountBadge = (type) => {
  const badges = {
    checking: 'badge-info',
    savings: 'badge-success',
    credit: 'badge-warning',
    investment: 'badge-neutral'
  };
  return badges[type] || 'badge-neutral';
};

const getProgressWidth = (budget) => {
  const percent = Math.min((budget.spent / budget.limit) * 100, 100);
  return `${percent}%`;
};

const getProgressClass = (budget) => {
  const percent = (budget.spent / budget.limit) * 100;
  if (percent >= 100) return 'progress-danger';
  if (percent >= 75) return 'progress-warning';
  return 'progress-success';
};
</script>

<style scoped>
.dashboard-view {
  padding: var(--space-6);
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-8);
}

.page-title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.page-subtitle {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.header-date {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  background: var(--bg-secondary);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
  border: 1px solid var(--border-light);
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-5);
  margin-bottom: var(--space-8);
}

.section {
  margin-bottom: var(--space-8);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);
}

.section-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
}

/* Accounts Grid */
.accounts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--space-4);
}

.account-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
  transition: all var(--transition-base);
}

.account-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.account-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
}

.account-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.account-name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.account-institution {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-bottom: var(--space-3);
}

.account-balance {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

/* Transactions List */
.transactions-list {
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  overflow: hidden;
}

.transaction-item {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border-light);
  transition: background var(--transition-fast);
}

.transaction-item:hover {
  background: var(--bg-tertiary);
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.transaction-details {
  flex: 1;
  min-width: 0;
}

.transaction-name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.transaction-meta {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-top: var(--space-1);
}

.transaction-amount {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.amount-positive {
  color: var(--accent-500);
}

.amount-negative {
  color: var(--danger-500);
}

/* Budget Cards */
.budgets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-4);
}

.budget-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
}

.budget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-3);
}

.budget-name {
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
}

.budget-values {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.progress-bar {
  height: 8px;
  background: var(--neutral-200);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: var(--space-2);
}

.progress-fill {
  height: 100%;
  border-radius: var(--radius-full);
  transition: width var(--transition-slow);
}

.progress-success {
  background: linear-gradient(90deg, var(--accent-400), var(--accent-500));
}

.progress-warning {
  background: linear-gradient(90deg, var(--warning-400), var(--warning-500));
}

.progress-danger {
  background: linear-gradient(90deg, var(--danger-400), var(--danger-500));
}

.budget-remaining {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .dashboard-view {
    padding: var(--space-4);
  }

  .page-header {
    flex-direction: column;
    gap: var(--space-3);
  }

  .summary-cards {
    grid-template-columns: 1fr;
  }
}
</style>
