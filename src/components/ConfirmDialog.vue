<template>
  <Teleport to="body">
    <div class="modal-overlay" v-if="modelValue" @click.self="handleCancel">
      <div class="confirm-dialog">
        <div class="confirm-icon" :class="`icon-${variant}`">
          {{ variantIcon }}
        </div>
        <h3 class="confirm-title">{{ title }}</h3>
        <p class="confirm-message">{{ message }}</p>
        <div class="confirm-actions">
          <button class="btn btn-secondary" @click="handleCancel">
            {{ cancelText }}
          </button>
          <button 
            class="btn"
            :class="confirmButtonClass"
            @click="handleConfirm"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'Confirm Action'
  },
  message: {
    type: String,
    default: 'Are you sure you want to proceed?'
  },
  confirmText: {
    type: String,
    default: 'Confirm'
  },
  cancelText: {
    type: String,
    default: 'Cancel'
  },
  variant: {
    type: String,
    default: 'danger' // danger, warning, info
  }
});

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel']);

const variantIcon = computed(() => {
  switch (props.variant) {
    case 'danger': return '⚠️';
    case 'warning': return '⚡';
    case 'info': return 'ℹ️';
    default: return '❓';
  }
});

const confirmButtonClass = computed(() => {
  return props.variant === 'danger' ? 'btn-danger' : 'btn-primary';
});

const handleConfirm = () => {
  emit('confirm');
  emit('update:modelValue', false);
};

const handleCancel = () => {
  emit('cancel');
  emit('update:modelValue', false);
};
</script>

<style scoped>
.confirm-dialog {
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  padding: var(--space-8);
  width: 100%;
  max-width: 400px;
  text-align: center;
  animation: slideUp var(--transition-base) ease-out;
}

.confirm-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--space-4);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}

.icon-danger {
  background: var(--danger-100);
}

.icon-warning {
  background: var(--warning-100);
}

.icon-info {
  background: var(--primary-100);
}

.confirm-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.confirm-message {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-6);
  line-height: var(--line-height-relaxed);
}

.confirm-actions {
  display: flex;
  gap: var(--space-3);
  justify-content: center;
}

.confirm-actions .btn {
  min-width: 100px;
}
</style>
