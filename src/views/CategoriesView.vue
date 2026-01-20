<template>
  <div class="categories-view">
    <header class="page-header">
      <div>
        <h1 class="page-title">Categories</h1>
        <p class="page-subtitle">Organize your transactions</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">➕ Add Category</button>
    </header>

    <div class="type-tabs">
      <button class="tab-btn" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">All</button>
      <button class="tab-btn" :class="{ active: activeTab === 'income' }" @click="activeTab = 'income'">Income</button>
      <button class="tab-btn" :class="{ active: activeTab === 'expense' }" @click="activeTab = 'expense'">Expenses</button>
    </div>

    <div class="categories-grid">
      <div v-for="cat in filteredCategories" :key="cat.id" class="category-card">
        <div class="category-icon" :style="{ background: cat.color + '20' }">{{ cat.icon }}</div>
        <div class="category-info">
          <h3 class="category-name">{{ cat.name }}</h3>
          <span class="badge" :class="cat.type === 'income' ? 'badge-success' : 'badge-danger'">{{ cat.type }}</span>
        </div>
        <div class="category-actions">
          <button class="btn btn-ghost btn-sm" @click="openEditModal(cat)">✏️</button>
          <button class="btn btn-ghost btn-sm" @click="openDeleteConfirm(cat)">🗑️</button>
        </div>
      </div>
    </div>

    <CrudModal v-model="showModal" :title="isEditing ? 'Edit Category' : 'Add Category'" @confirm="handleSave">
      <form @submit.prevent="handleSave">
        <div class="form-group"><label class="form-label">Name</label><input type="text" class="form-input" v-model="formData.name" required /></div>
        <div class="form-group"><label class="form-label">Type</label><select class="form-select" v-model="formData.type"><option value="expense">Expense</option><option value="income">Income</option></select></div>
        <div class="form-group"><label class="form-label">Icon</label><input type="text" class="form-input" v-model="formData.icon" maxlength="2" /></div>
        <div class="form-group"><label class="form-label">Color</label><input type="color" class="form-input" v-model="formData.color" /></div>
      </form>
    </CrudModal>

    <ConfirmDialog v-model="showDeleteConfirm" title="Delete Category" :message="`Delete '${selectedItem?.name}'?`" @confirm="handleDelete" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import CrudModal from '../components/CrudModal.vue';
import ConfirmDialog from '../components/ConfirmDialog.vue';
import { useFinanceData } from '../composables/useFinanceData.js';

const { categories, incomeCategories, expenseCategories, addCategory, updateCategory, deleteCategory } = useFinanceData();

const activeTab = ref('all');
const filteredCategories = computed(() => {
  if (activeTab.value === 'income') return incomeCategories.value;
  if (activeTab.value === 'expense') return expenseCategories.value;
  return categories.value;
});

const showModal = ref(false);
const isEditing = ref(false);
const selectedItem = ref(null);
const formData = ref({ name: '', type: 'expense', icon: '🏷️', color: '#3B82F6' });

const openCreateModal = () => { isEditing.value = false; formData.value = { name: '', type: 'expense', icon: '🏷️', color: '#3B82F6' }; showModal.value = true; };
const openEditModal = (cat) => { isEditing.value = true; selectedItem.value = cat; formData.value = { ...cat }; showModal.value = true; };
const handleSave = () => { isEditing.value ? updateCategory(selectedItem.value.id, formData.value) : addCategory(formData.value); showModal.value = false; };

const showDeleteConfirm = ref(false);
const openDeleteConfirm = (cat) => { selectedItem.value = cat; showDeleteConfirm.value = true; };
const handleDelete = () => { deleteCategory(selectedItem.value.id); selectedItem.value = null; };
</script>

<style scoped>
.categories-view { padding: var(--space-6); max-width: 1400px; margin: 0 auto; }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-6); }
.page-title { font-size: var(--font-size-3xl); font-weight: var(--font-weight-bold); margin-bottom: var(--space-1); }
.page-subtitle { font-size: var(--font-size-sm); color: var(--text-secondary); }
.type-tabs { display: flex; gap: var(--space-2); margin-bottom: var(--space-6); background: var(--bg-secondary); padding: var(--space-1); border-radius: var(--radius-lg); border: 1px solid var(--border-light); width: fit-content; }
.tab-btn { padding: var(--space-2) var(--space-4); font-size: var(--font-size-sm); color: var(--text-secondary); border-radius: var(--radius-md); transition: all var(--transition-fast); }
.tab-btn:hover { background: var(--bg-tertiary); }
.tab-btn.active { color: var(--text-inverse); background: var(--primary-500); }
.categories-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-4); }
.category-card { background: var(--bg-secondary); border: 1px solid var(--border-light); border-radius: var(--radius-xl); padding: var(--space-5); display: flex; align-items: center; gap: var(--space-4); transition: all var(--transition-base); }
.category-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
.category-icon { width: 48px; height: 48px; border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; }
.category-info { flex: 1; }
.category-name { font-weight: var(--font-weight-semibold); margin-bottom: var(--space-1); }
.category-actions { display: flex; gap: var(--space-1); }
.form-group { margin-bottom: var(--space-4); }
</style>
