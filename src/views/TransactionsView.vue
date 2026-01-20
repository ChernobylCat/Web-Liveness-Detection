<template>
  <div class="transactions-view">
    <header class="page-header">
      <div>
        <h1 class="page-title">Transactions</h1>
        <p class="page-subtitle">Manage your income and expenses</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">
        <span>➕</span>
        Add Transaction
      </button>
    </header>

    <DataTable
      :data="transactionsWithDetails"
      :columns="columns"
      :searchKeys="['description', 'categoryName', 'accountName']"
      searchPlaceholder="Search transactions..."
      @edit="openEditModal"
      @delete="openDeleteConfirm"
    >
      <!-- Filter Slot -->
      <template #filters>
        <select 
          class="form-select" 
          v-model="typeFilter"
          style="min-width: 140px"
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </template>

      <!-- Custom Cell Templates -->
      <template #cell-date="{ value }">
        <span class="date-cell">{{ formatDate(value) }}</span>
      </template>

      <template #cell-description="{ row }">
        <div class="description-cell">
          <span class="category-icon" :style="{ background: row.category?.color + '20' }">
            {{ row.category?.icon || '💳' }}
          </span>
          <div>
            <p class="description-text">{{ row.description }}</p>
            <p class="description-meta">{{ row.category?.name }}</p>
          </div>
        </div>
      </template>

      <template #cell-accountName="{ row }">
        <span class="badge badge-info">{{ row.account?.name || 'Unknown' }}</span>
      </template>

      <template #cell-amount="{ row }">
        <span 
          class="amount" 
          :class="row.amount >= 0 ? 'amount-positive' : 'amount-negative'"
        >
          {{ formatCurrency(row.amount) }}
        </span>
      </template>

      <template #cell-type="{ row }">
        <span 
          class="badge" 
          :class="row.type === 'income' ? 'badge-success' : 'badge-danger'"
        >
          {{ row.type }}
        </span>
      </template>
    </DataTable>

    <!-- Create/Edit Modal -->
    <CrudModal
      v-model="showModal"
      :title="isEditing ? 'Edit Transaction' : 'Add Transaction'"
      :confirmText="isEditing ? 'Update' : 'Create'"
      @confirm="handleSave"
    >
      <form class="form-grid" @submit.prevent="handleSave">
        <div class="form-group">
          <label class="form-label">Type</label>
          <select class="form-select" v-model="formData.type" required>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Date</label>
          <input 
            type="date" 
            class="form-input" 
            v-model="formData.date"
            required
          />
        </div>

        <div class="form-group full-width">
          <label class="form-label">Description</label>
          <input 
            type="text" 
            class="form-input" 
            v-model="formData.description"
            placeholder="What was this transaction for?"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Amount</label>
          <input 
            type="number" 
            class="form-input" 
            v-model.number="formData.amount"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Account</label>
          <select class="form-select" v-model="formData.accountId" required>
            <option value="" disabled>Select account</option>
            <option 
              v-for="account in accounts" 
              :key="account.id" 
              :value="account.id"
            >
              {{ account.name }}
            </option>
          </select>
        </div>

        <div class="form-group full-width">
          <label class="form-label">Category</label>
          <select class="form-select" v-model="formData.categoryId" required>
            <option value="" disabled>Select category</option>
            <optgroup label="Income" v-if="formData.type === 'income'">
              <option 
                v-for="cat in incomeCategories" 
                :key="cat.id" 
                :value="cat.id"
              >
                {{ cat.icon }} {{ cat.name }}
              </option>
            </optgroup>
            <optgroup label="Expenses" v-if="formData.type === 'expense'">
              <option 
                v-for="cat in expenseCategories" 
                :key="cat.id" 
                :value="cat.id"
              >
                {{ cat.icon }} {{ cat.name }}
              </option>
            </optgroup>
          </select>
        </div>

        <div class="form-group full-width">
          <label class="form-label">Notes (Optional)</label>
          <textarea 
            class="form-input" 
            v-model="formData.notes"
            rows="2"
            placeholder="Add any additional notes..."
          ></textarea>
        </div>
      </form>
    </CrudModal>

    <!-- Delete Confirmation -->
    <ConfirmDialog
      v-model="showDeleteConfirm"
      title="Delete Transaction"
      :message="`Are you sure you want to delete '${selectedItem?.description}'? This action cannot be undone.`"
      confirmText="Delete"
      @confirm="handleDelete"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import DataTable from '../components/DataTable.vue';
import CrudModal from '../components/CrudModal.vue';
import ConfirmDialog from '../components/ConfirmDialog.vue';
import { useFinanceData } from '../composables/useFinanceData.js';
import { formatCurrency, formatDate } from '../data/demoData.js';

const {
  transactions,
  accounts,
  incomeCategories,
  expenseCategories,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  getTransactionWithDetails,
  getCategoryById,
  getAccountById
} = useFinanceData();

// Table columns
const columns = [
  { key: 'date', label: 'Date', sortable: true, width: '120px' },
  { key: 'description', label: 'Description', sortable: true },
  { key: 'accountName', label: 'Account', sortable: true, width: '150px' },
  { key: 'amount', label: 'Amount', sortable: true, width: '140px' },
  { key: 'type', label: 'Type', sortable: true, width: '100px' }
];

// Filter
const typeFilter = ref('');

// Compute transactions with details
const transactionsWithDetails = computed(() => {
  let data = transactions.value.map(t => ({
    ...t,
    category: getCategoryById(t.categoryId),
    account: getAccountById(t.accountId),
    categoryName: getCategoryById(t.categoryId)?.name || '',
    accountName: getAccountById(t.accountId)?.name || ''
  }));

  if (typeFilter.value) {
    data = data.filter(t => t.type === typeFilter.value);
  }

  return data.sort((a, b) => new Date(b.date) - new Date(a.date));
});

// Modal state
const showModal = ref(false);
const isEditing = ref(false);
const selectedItem = ref(null);

const defaultFormData = {
  date: new Date().toISOString().split('T')[0],
  description: '',
  amount: '',
  categoryId: '',
  accountId: '',
  type: 'expense',
  notes: ''
};

const formData = ref({ ...defaultFormData });

// Watch type change to reset category
watch(() => formData.value.type, () => {
  formData.value.categoryId = '';
});

const openCreateModal = () => {
  isEditing.value = false;
  formData.value = { ...defaultFormData };
  showModal.value = true;
};

const openEditModal = (row) => {
  isEditing.value = true;
  selectedItem.value = row;
  formData.value = {
    date: row.date,
    description: row.description,
    amount: Math.abs(row.amount),
    categoryId: row.categoryId,
    accountId: row.accountId,
    type: row.type,
    notes: row.notes || ''
  };
  showModal.value = true;
};

const handleSave = () => {
  const amount = formData.value.type === 'expense' 
    ? -Math.abs(formData.value.amount)
    : Math.abs(formData.value.amount);

  const transactionData = {
    ...formData.value,
    amount
  };

  if (isEditing.value) {
    updateTransaction(selectedItem.value.id, transactionData);
  } else {
    addTransaction(transactionData);
  }

  showModal.value = false;
};

// Delete confirmation
const showDeleteConfirm = ref(false);

const openDeleteConfirm = (row) => {
  selectedItem.value = row;
  showDeleteConfirm.value = true;
};

const handleDelete = () => {
  if (selectedItem.value) {
    deleteTransaction(selectedItem.value.id);
    selectedItem.value = null;
  }
};
</script>

<style scoped>
.transactions-view {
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

.date-cell {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  white-space: nowrap;
}

.description-cell {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.category-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}

.description-text {
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
}

.description-meta {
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

@media (max-width: 768px) {
  .transactions-view {
    padding: var(--space-4);
  }

  .page-header {
    flex-direction: column;
    gap: var(--space-4);
  }

  .page-header .btn {
    width: 100%;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
