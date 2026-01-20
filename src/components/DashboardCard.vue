<template>
  <div class="dashboard-card" :class="[`card-${variant}`]">
    <div class="card-icon" :style="{ background: iconBg }">
      <span>{{ icon }}</span>
    </div>
    <div class="card-content">
      <p class="card-label">{{ label }}</p>
      <p class="card-value" :class="{ 'positive': isPositive, 'negative': isNegative }">
        {{ formattedValue }}
      </p>
      <p class="card-trend" v-if="trend">
        <span :class="trendClass">{{ trendIcon }} {{ trend }}</span>
        <span class="trend-label">vs last month</span>
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    required: true
  },
  icon: {
    type: String,
    default: '📊'
  },
  iconBg: {
    type: String,
    default: 'linear-gradient(135deg, var(--primary-400), var(--primary-600))'
  },
  variant: {
    type: String,
    default: 'default' // default, success, danger, warning
  },
  format: {
    type: String,
    default: 'currency' // currency, percent, number
  },
  trend: {
    type: String,
    default: ''
  },
  trendDirection: {
    type: String,
    default: 'neutral' // up, down, neutral
  }
});

const formattedValue = computed(() => {
  if (typeof props.value === 'string') return props.value;
  
  switch (props.format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
      }).format(props.value);
    case 'percent':
      return `${props.value.toFixed(1)}%`;
    case 'number':
      return new Intl.NumberFormat('en-US').format(props.value);
    default:
      return props.value;
  }
});

const isPositive = computed(() => props.variant === 'success' || (typeof props.value === 'number' && props.value > 0 && props.format === 'currency'));
const isNegative = computed(() => props.variant === 'danger');

const trendClass = computed(() => ({
  'trend-up': props.trendDirection === 'up',
  'trend-down': props.trendDirection === 'down'
}));

const trendIcon = computed(() => {
  if (props.trendDirection === 'up') return '↑';
  if (props.trendDirection === 'down') return '↓';
  return '';
});
</script>

<style scoped>
.dashboard-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-light);
  padding: var(--space-5);
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
  transition: all var(--transition-base);
}

.dashboard-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.card-content {
  flex: 1;
  min-width: 0;
}

.card-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-1);
}

.card-value {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  line-height: var(--line-height-tight);
  font-variant-numeric: tabular-nums;
}

.card-value.positive {
  color: var(--accent-500);
}

.card-value.negative {
  color: var(--danger-500);
}

.card-trend {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-2);
  font-size: var(--font-size-xs);
}

.trend-up {
  color: var(--accent-500);
  font-weight: var(--font-weight-medium);
}

.trend-down {
  color: var(--danger-500);
  font-weight: var(--font-weight-medium);
}

.trend-label {
  color: var(--text-tertiary);
}

/* Variants */
.card-success {
  border-color: var(--accent-200);
  background: linear-gradient(135deg, var(--accent-50), var(--bg-secondary));
}

.card-danger {
  border-color: var(--danger-100);
  background: linear-gradient(135deg, var(--danger-50), var(--bg-secondary));
}

.card-warning {
  border-color: var(--warning-100);
  background: linear-gradient(135deg, var(--warning-50), var(--bg-secondary));
}
</style>
