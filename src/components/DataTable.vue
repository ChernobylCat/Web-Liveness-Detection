<template>
  <div class="data-table-wrapper">
    <!-- Table Header / Search / Filters -->
    <div class="table-toolbar">
      <div class="search-wrapper">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          class="form-input search-input"
          :placeholder="searchPlaceholder"
          v-model="searchQuery"
        />
      </div>
      <slot name="filters"></slot>
      <slot name="actions"></slot>
    </div>

    <!-- Table -->
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              :class="{ sortable: column.sortable }"
              :style="{ width: column.width }"
              @click="column.sortable && handleSort(column.key)"
            >
              <span class="th-content">
                {{ column.label }}
                <span v-if="column.sortable && sortKey === column.key" class="sort-icon">
                  {{ sortOrder === 'asc' ? '↑' : '↓' }}
                </span>
              </span>
            </th>
            <th v-if="showActions" style="width: 120px">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="paginatedData.length === 0">
            <td :colspan="columns.length + (showActions ? 1 : 0)">
              <div class="empty-state">
                <span class="empty-state-icon">📭</span>
                <p>No data found</p>
              </div>
            </td>
          </tr>
          <tr
            v-for="row in paginatedData"
            :key="row.id"
            class="table-row"
          >
            <td v-for="column in columns" :key="column.key">
              <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">
                {{ row[column.key] }}
              </slot>
            </td>
            <td v-if="showActions">
              <div class="row-actions">
                <button class="btn btn-ghost btn-sm" @click="$emit('edit', row)">
                  ✏️
                </button>
                <button class="btn btn-ghost btn-sm" @click="$emit('delete', row)">
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="table-footer" v-if="totalPages > 1">
      <div class="pagination-info">
        Showing {{ startIndex + 1 }} - {{ endIndex }} of {{ filteredData.length }} items
      </div>
      <div class="pagination">
        <button
          class="pagination-btn"
          :disabled="currentPage === 1"
          @click="currentPage = 1"
        >
          ««
        </button>
        <button
          class="pagination-btn"
          :disabled="currentPage === 1"
          @click="currentPage--"
        >
          «
        </button>
        <button
          v-for="page in visiblePages"
          :key="page"
          class="pagination-btn"
          :class="{ active: page === currentPage }"
          @click="currentPage = page"
        >
          {{ page }}
        </button>
        <button
          class="pagination-btn"
          :disabled="currentPage === totalPages"
          @click="currentPage++"
        >
          »
        </button>
        <button
          class="pagination-btn"
          :disabled="currentPage === totalPages"
          @click="currentPage = totalPages"
        >
          »»
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  data: {
    type: Array,
    required: true
  },
  columns: {
    type: Array,
    required: true
    // { key: 'name', label: 'Name', sortable: true, width: '200px' }
  },
  searchPlaceholder: {
    type: String,
    default: 'Search...'
  },
  searchKeys: {
    type: Array,
    default: () => []
  },
  showActions: {
    type: Boolean,
    default: true
  },
  pageSize: {
    type: Number,
    default: 10
  }
});

defineEmits(['edit', 'delete']);

const searchQuery = ref('');
const sortKey = ref('');
const sortOrder = ref('asc');
const currentPage = ref(1);

// Reset page when search changes
watch(searchQuery, () => {
  currentPage.value = 1;
});

// Filtered data based on search
const filteredData = computed(() => {
  if (!searchQuery.value.trim()) return props.data;

  const query = searchQuery.value.toLowerCase();
  const keys = props.searchKeys.length > 0 ? props.searchKeys : props.columns.map(c => c.key);

  return props.data.filter(row => {
    return keys.some(key => {
      const value = row[key];
      if (value == null) return false;
      return String(value).toLowerCase().includes(query);
    });
  });
});

// Sorted data
const sortedData = computed(() => {
  if (!sortKey.value) return filteredData.value;

  return [...filteredData.value].sort((a, b) => {
    const aVal = a[sortKey.value];
    const bVal = b[sortKey.value];

    if (aVal == null) return 1;
    if (bVal == null) return -1;

    let comparison = 0;
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      comparison = aVal - bVal;
    } else {
      comparison = String(aVal).localeCompare(String(bVal));
    }

    return sortOrder.value === 'asc' ? comparison : -comparison;
  });
});

// Pagination
const totalPages = computed(() => Math.ceil(sortedData.value.length / props.pageSize));
const startIndex = computed(() => (currentPage.value - 1) * props.pageSize);
const endIndex = computed(() => Math.min(startIndex.value + props.pageSize, sortedData.value.length));
const paginatedData = computed(() => sortedData.value.slice(startIndex.value, endIndex.value));

const visiblePages = computed(() => {
  const pages = [];
  const total = totalPages.value;
  const current = currentPage.value;
  
  let start = Math.max(1, current - 2);
  let end = Math.min(total, current + 2);
  
  if (current <= 3) {
    end = Math.min(5, total);
  }
  if (current >= total - 2) {
    start = Math.max(1, total - 4);
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  
  return pages;
});

// Sort handler
const handleSort = (key) => {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortKey.value = key;
    sortOrder.value = 'asc';
  }
};
</script>

<style scoped>
.data-table-wrapper {
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-light);
  overflow: hidden;
}

.table-toolbar {
  padding: var(--space-4);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
  border-bottom: 1px solid var(--border-light);
}

.search-wrapper {
  flex: 1;
  min-width: 200px;
  max-width: 320px;
}

.table-container {
  overflow-x: auto;
}

.th-content {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.sort-icon {
  font-size: var(--font-size-xs);
  color: var(--primary-500);
}

.table-row {
  animation: fadeIn var(--transition-fast) ease-out;
}

.row-actions {
  display: flex;
  gap: var(--space-1);
}

.table-footer {
  padding: var(--space-4);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--border-light);
}

.pagination-info {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.empty-state {
  padding: var(--space-8);
}

@media (max-width: 768px) {
  .table-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-wrapper {
    max-width: 100%;
  }

  .table-footer {
    flex-direction: column;
    text-align: center;
  }
}
</style>
