<template>
  <Teleport to="body">
    <div class="modal-overlay" v-if="modelValue" @click.self="handleClose">
      <div class="modal" :style="{ maxWidth: width }">
        <div class="modal-header">
          <h2 class="modal-title">{{ title }}</h2>
          <button class="btn btn-ghost btn-icon" @click="handleClose">
            ✕
          </button>
        </div>
        <div class="modal-body">
          <slot></slot>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="handleClose">
            {{ cancelText }}
          </button>
          <button 
            class="btn btn-primary" 
            @click="$emit('confirm')"
            :disabled="confirmDisabled"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'Modal Title'
  },
  confirmText: {
    type: String,
    default: 'Save'
  },
  cancelText: {
    type: String,
    default: 'Cancel'
  },
  confirmDisabled: {
    type: Boolean,
    default: false
  },
  width: {
    type: String,
    default: '500px'
  }
});

const emit = defineEmits(['update:modelValue', 'confirm', 'close']);

const handleClose = () => {
  emit('update:modelValue', false);
  emit('close');
};
</script>
