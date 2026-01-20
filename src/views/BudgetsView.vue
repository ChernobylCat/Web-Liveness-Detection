<template>
  <div class="budgets-view">
    <header class="page-header">
      <div>
        <h1 class="page-title">Budgets</h1>
        <p class="page-subtitle">Track your monthly spending limits</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">➕ Add Budget</button>
    </header>

    <div class="budgets-grid">
      <div v-for="budget in budgets" :key="budget.id" class="budget-card">
        <div class="budget-header">
          <div class="budget-icon" :style="{ background: budget.color + '20' }">
            {{ getCategoryIcon(budget.categoryId) }}
          </div>
          <div class="budget-info">
            <h3 class="budget-name">{{ budget.name }}</h3>
            <span class="budget-period">{{ budget.period }}</span>
          </div>
          <div class="budget-actions">
            <button class="btn btn-ghost btn-sm" @click="openEditModal(budget)">✏️</button>
            <button class="btn btn-ghost btn-sm" @click="openDeleteConfirm(budget)">🗑️</button>
          </div>
        </div>
        
        <div class="budget-progress">
          <div class="progress-header">
            <span class="spent">{{ formatCurrency(budget.spent) }}</span>
            <span class="limit">of {{ formatCurrency(budget.limit) }}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" :class="getProgressClass(budget)" :style="{ width: getProgressWidth(budget) }"></div>
          </div>
          <div class="progress-footer">
            <span :class="{ 'text-danger': budget.spent > budget.limit }">
              {{ budget.spent > budget.limit ? 'Over by' : 'Remaining:' }} {{ formatCurrency(Math.abs(budget.limit - budget.spent)) }}
            </span>
            <span>{{ getProgressPercent(budget) }}%</span>
          </div>
        </div>
      </div>
    </div>

    <CrudModal v-model="showModal" :title="isEditing ? 'Edit Budget' : 'Add Budget'" @confirm="handleSave">
      <form @submit.prevent="handleSave">
        <div class="form-group"><label class="form-label">Name</label><input type="text" class="form-input" v-model="formData.name" required /></div>
        <div class="form-group"><label class="form-label">Category</label>
          <select class="form-select" v-model="formData.categoryId">
            <option value="">Select category</option>
            <option v-for="cat in expenseCategories" :key="cat.id" :value="cat.id">{{ cat.icon }} {{ cat.name }}</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Monthly Limit</label><input type="number" class="form-input" v-model.number="formData.limit" min="1" step="0.01" required /></div>
        <div class="form-group"><label class="form-label">Color</label><input type="color" class="form-input" v-model="formData.color" /></div>
      </form>
    </CrudModal>

    <ConfirmDialog v-model="showDeleteConfirm" title="Delete Budget" :message="`Delete '${selectedItem?.name}'?`" @confirm="handleDelete" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import CrudModal from '../components/CrudModal.vue';
import ConfirmDialog from '../components/ConfirmDialog.vue';
import { useFinanceData } from '../composables/useFinanceData.js';
import { formatCurrency, getCategoryById } from '../data/demoData.js';

const { budgets, expenseCategories, addBudget, updateBudget, deleteBudget } = useFinanceData();

const getCategoryIcon = (catId) => getCategoryById(catId)?.icon || '📊';
const getProgressWidth = (b) => `${Math.min((b.spent / b.limit) * 100, 100)}%`;
const getProgressPercent = (b) => Math.round((b.spent / b.limit) * 100);
const getProgressClass = (b) => {
  const pct = (b.spent / b.limit) * 100;
  if (pct >= 100) return 'progress-danger';
  if (pct >= 75) return 'progress-warning';
  return 'progress-success';
};

const showModal = ref(false);
const isEditing = ref(false);
const selectedItem = ref(null);
const formData = ref({ name: '', categoryId: '', limit: 500, color: '#3B82F6', period: 'monthly' });

const openCreateModal = () => { isEditing.value = false; formData.value = { name: '', categoryId: '', limit: 500, color: '#3B82F6', period: 'monthly' }; showModal.value = true; };
const openEditModal = (b) => { isEditing.value = true; selectedItem.value = b; formData.value = { ...b }; showModal.value = true; };
const handleSave = () => { isEditing.value ? updateBudget(selectedItem.value.id, formData.value) : addBudget(formData.value); showModal.value = false; };

const showDeleteConfirm = ref(false);
const openDeleteConfirm = (b) => { selectedItem.value = b; showDeleteConfirm.value = true; };
const handleDelete = () => { deleteBudget(selectedItem.value.id); selectedItem.value = null; };
</script>

<style scoped>
.budgets-view { padding: var(--space-6); max-width: 1400px; margin: 0 auto; }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-6); }
.page-title { font-size: var(--font-size-3xl); font-weight: var(--font-weight-bold); margin-bottom: var(--space-1); }
.page-subtitle { font-size: var(--font-size-sm); color: var(--text-secondary); }
.budgets-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: var(--space-5); }
.budget-card { background: var(--bg-secondary); border: 1px solid var(--border-light); border-radius: var(--radius-xl); padding: var(--space-5); transition: all var(--transition-base); }
.budget-card:hover { box-shadow: var(--shadow-md); }
.budget-header { display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4); }
.budget-icon { width: 44px; height: 44px; border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; font-size: 1.25rem; }
.budget-info { flex: 1; }
.budget-name { font-weight: var(--font-weight-semibold); }
.budget-period { font-size: var(--font-size-xs); color: var(--text-tertiary); text-transform: capitalize; }
.budget-actions { display: flex; gap: var(--space-1); }
.progress-header { display: flex; justify-content: space-between; margin-bottom: var(--space-2); }
.spent { font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); }
.limit { font-size: var(--font-size-sm); color: var(--text-secondary); }
.progress-bar { height: 10px; background: var(--neutral-200); border-radius: var(--radius-full); overflow: hidden; }
.progress-fill { height: 100%; border-radius: var(--radius-full); transition: width var(--transition-slow); }
.progress-success { background: linear-gradient(90deg, var(--accent-400), var(--accent-500)); }
.progress-warning { background: linear-gradient(90deg, var(--warning-400), var(--warning-500)); }
.progress-danger { background: linear-gradient(90deg, var(--danger-400), var(--danger-500)); }
.progress-footer { display: flex; justify-content: space-between; margin-top: var(--space-2); font-size: var(--font-size-xs); color: var(--text-secondary); }
.form-group { margin-bottom: var(--space-4); }
</style>
