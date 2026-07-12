<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },

  label: {
    type: String,
    default: '',
  },

  size: {
    type: String,
    default: 'small',
  },

  variant: {
    type: String,
    default: 'tonal',
  },
})

const statusConfig = {
  new: {
    label: 'Новая',
    color: 'info',
    icon: 'mdi-new-box',
  },

  confirmed: {
    label: 'Подтверждена',
    color: 'success',
    icon: 'mdi-check-circle-outline',
  },

  waiting: {
    label: 'Ожидает',
    color: 'warning',
    icon: 'mdi-clock-outline',
  },

  waiting_assignment: {
    label: 'Ожидает назначения',
    color: 'warning',
    icon: 'mdi-account-clock-outline',
  },

  driver_assigned: {
    label: 'Водитель назначен',
    color: 'primary',
    icon: 'mdi-account-check-outline',
  },

  ready: {
    label: 'Готов',
    color: 'success',
    icon: 'mdi-check',
  },

  boarding: {
    label: 'Посадка',
    color: 'warning',
    icon: 'mdi-account-arrow-right-outline',
  },

  in_progress: {
    label: 'В пути',
    color: 'primary',
    icon: 'mdi-bus-clock',
  },

  completed: {
    label: 'Выполнена',
    color: 'success',
    icon: 'mdi-check-all',
  },

  cancelled: {
    label: 'Отменена',
    color: 'error',
    icon: 'mdi-close-circle-outline',
  },

  unpaid: {
    label: 'Не оплачено',
    color: 'error',
    icon: 'mdi-credit-card-off-outline',
  },

  partially_paid: {
    label: 'Частично оплачено',
    color: 'warning',
    icon: 'mdi-credit-card-clock-outline',
  },

  paid: {
    label: 'Оплачено',
    color: 'success',
    icon: 'mdi-credit-card-check-outline',
  },

  refunded: {
    label: 'Возврат',
    color: 'info',
    icon: 'mdi-cash-refund',
  },

  active: {
    label: 'Активен',
    color: 'success',
    icon: 'mdi-check-circle-outline',
  },

  inactive: {
    label: 'Неактивен',
    color: 'secondary',
    icon: 'mdi-minus-circle-outline',
  },

  available: {
    label: 'Свободен',
    color: 'success',
    icon: 'mdi-check-circle-outline',
  },

  busy: {
    label: 'Занят',
    color: 'warning',
    icon: 'mdi-clock-outline',
  },

  maintenance: {
    label: 'На обслуживании',
    color: 'error',
    icon: 'mdi-tools',
  },
}

const currentStatus = computed(() => {
  return statusConfig[props.status] ?? {
    label: props.label || props.status,
    color: 'secondary',
    icon: 'mdi-help-circle-outline',
  }
})

const displayLabel = computed(() => {
  return props.label || currentStatus.value.label
})
</script>

<template>
  <v-chip
    :color="currentStatus.color"
    :prepend-icon="currentStatus.icon"
    :size="size"
    :variant="variant"
  >
    {{ displayLabel }}
  </v-chip>
</template>