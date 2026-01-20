<template>
  <div class="accounts-view">
    <header class="page-header">
      <div>
        <h1 class="page-title">Accounts</h1>
        <p class="page-subtitle">Manage your financial accounts</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">
        <span>➕</span>
        Add Account
      </button>
    </header>

    <!-- Summary Cards -->
    <div class="accounts-summary">
      <div class="summary-item">
        <span class="summary-label">Total Assets</span>
        <span class="summary-value text-success">{{ formatCurrency(totalAssets) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Total Liabilities</span>
        <span class="summary-value text-danger">{{ formatCurrency(totalLiabilities) }}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Net Worth</span>
        <span class="summary-value">{{ formatCurrency(netWorth) }}</span>
      </div>
    </div>

    <DataTable
      :data="accounts"
      :columns="columns"
      :searchKeys="['name', 'institution', 'type']"
      searchPlaceholder="Search accounts..."
      @edit="openEditModal"
      @delete="openDeleteConfirm"
    >
      <template #cell-name="{ row }">
        <div class="account-name-cell">
          <div class="account-color" :style="{ background: row.color }"></div>
          <div>
            <p class="name-text">{{ row.name }}</p>
            <p class="institution-text">{{ row.institution }}</p>
          </div>
        </div>
      </template>

      <template #cell-type="{ row }">
        <span class="badge" :class="getTypeBadge(row.type)">
          {{ row.type }}
        </span>
      </template>

      <template #cell-balance="{ row }">
        <span 
          class="amount" 
          :class="row.balance >= 0 ? 'amount-positive' : 'amount-negative'"
        >
          {{ formatCurrency(row.balance) }}
        </span>
      </template>

      <template #cell-isActive="{ row }">
        <span class="status-dot" :class="row.isActive ? 'status-dot-success' : 'status-dot-danger'"></span>
        {{ row.isActive ? 'Active' : 'Inactive' }}
      </template>
    </DataTable>

    <!-- Create/Edit Modal -->
    <CrudModal
      v-model="showModal"
      :title="isEditing ? 'Edit Account' : 'Add Account'"
      :confirmText="isEditing ? 'Update' : 'Create'"
      @confirm="handleSave"
    >
      <form class="form-grid" @submit.prevent="handleSave">
        <div class="form-group full-width">
          <label class="form-label">Account Name</label>
          <input 
            type="text" 
            class="form-input" 
            v-model="formData.name"
            placeholder="e.g., Main Checking"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Type</label>
          <select class="form-select" v-model="formData.type" required>
            <option value="checking">Checking</option>
            <option value="savings">Savings</option>
            <option value="credit">Credit Card</option>
            <option value="investment">Investment</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Balance</label>
          <input 
            type="number" 
            class="form-input" 
            v-model.number="formData.balance"
            step="0.01"
            placeholder="0.00"
            required
          />
        </div>

        <div class="form-group full-width">
          <label class="form-label">Institution</label>
          <input 
            type="text" 
            class="form-input" 
            v-model="formData.institution"
            placeholder="e.g., Chase Bank"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Color</label>
          <input 
            type="color" 
            class="form-input color-input" 
            v-model="formData.color"
          />
        </div>

        <div class="form-group">
          <label class="form-label">Currency</label>
          <select class="form-select" v-model="formData.currency">
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
          </select>
        </div>
      </form>
    </CrudModal>

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model="showDeleteConfirm"
      title="Delete Account"
      :message="`Are you sure you want to delete '${selectedItem?.name}'? All associated transactions will remain but become unlinked.`"
      confirmText="Delete"
      @confirm="handleDelete"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import DataTable from '../components/DataTable.vue';
import CrudModal from '../components/CrudModal.vue';
import ConfirmDialog from '../components/ConfirmDialog.vue';
import { useFinanceData } from '../composables/useFinanceData.js';
import { formatCurrency } from '../data/demoData.js';

const {
  accounts,
  addAccount,
  updateAccount,
  deleteAccount
} = useFinanceData();

const columns = [
  { key: 'name', label: 'Account', sortable: true },
  { key: 'type', label: 'Type', sortable: true, width: '120px' },
  { key: 'balance', label: 'Balance', sortable: true, width: '150px' },
  { key: 'isActive', label: 'Status', sortable: true, width: '100px' }
];

// Computed totals
const totalAssets = computed(() => 
  accounts.value
    .filter(a => a.balance > 0)
    .reduce((sum, a) => sum + a.balance, 0)
);

const totalLiabilities = computed(() => 
  Math.abs(accounts.value
    .filter(a => a.balance < 0)
    .reduce((sum, a) => sum + a.balance, 0))
);

const netWorth = computed(() => totalAssets.value - totalLiabilities.value);

const getTypeBadge = (type) => {
  const badges = {
    checking: 'badge-info',
    savings: 'badge-success',
    credit: 'badge-warning',
    investment: 'badge-neutral'
  };
  return badges[type] || 'badge-neutral';
};

// Modal state
const showModal = ref(false);
const isEditing = ref(false);
const selectedItem = ref(null);

const defaultFormData = {
  name: '',
  type: 'checking',
  balance: 0,
  institution: '',
  color: '#3B82F6',
  currency: 'USD'
};

const formData = ref({ ...defaultFormData });

const openCreateModal = () => {
  isEditing.value = false;
  formData.value = { ...defaultFormData };
  showModal.value = true;
};

const openEditModal = (row) => {
  isEditing.value = true;
  selectedItem.value = row;
  formData.value = { ...row };
  showModal.value = true;
};

const handleSave = () => {
  if (isEditing.value) {
    updateAccount(selectedItem.value.id, formData.value);
  } else {
    addAccount(formData.value);
  }
  showModal.value = false;
};

// Delete
const showDeleteConfirm = ref(false);

const openDeleteConfirm = (row) => {
  selectedItem.value = row;
  showDeleteConfirm.value = true;
};

const handleDelete = () => {
  if (selectedItem.value) {
    deleteAccount(selectedItem.value.id);
    selectedItem.value = null;
  }
};
</script>

<style scoped>
.accounts-view {
  padding: var(--space-6);
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-6);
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

.accounts-summary {
  display: flex;
  gap: var(--space-6);
  padding: var(--space-5);
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-6);
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.summary-label {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.summary-value {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  font-variant-numeric: tabular-nums;
}

.account-name-cell {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.account-color {
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}

.name-text {
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
}

.institution-text {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-top: 2px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.color-input {
  height: 40px;
  padding: var(--space-1);
  cursor: pointer;
}

@media (max-width: 768px) {
  .accounts-view {
    padding: var(--space-4);
  }

  .page-header {
    flex-direction: column;
    gap: var(--space-4);
  }

  .accounts-summary {
    flex-direction: column;
    gap: var(--space-4);
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
