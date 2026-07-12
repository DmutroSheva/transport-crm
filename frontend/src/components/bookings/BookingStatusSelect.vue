<script setup>
import { computed } from 'vue'

import { bookingStatuses } from '@/constants/bookingStatuses'

const props = defineProps({
  modelValue: {
    type: String,
    default: null,
  },

  label: {
    type: String,
    default: 'Статус заявки',
  },

  required: {
    type: Boolean,
    default: false,
  },

  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])

const statusModel = computed({
  get() {
    return props.modelValue
  },

  set(value) {
    emit('update:modelValue', value)
  },
})

const rules = [
  (value) => {
    if (!props.required) {
      return true
    }

    return Boolean(value) || 'Выберите статус заявки'
  },
]
</script>

<template>
  <v-select
    v-model="statusModel"
    :items="bookingStatuses"
    item-title="title"
    item-value="value"
    :label="label"
    :rules="rules"
    :disabled="disabled"
  >
    <template #item="{ props: itemProps, item }">
      <v-list-item
        v-bind="itemProps"
        :prepend-icon="item.raw.icon"
      >
        <template #append>
          <v-icon
            icon="mdi-circle"
            :color="item.raw.color"
            size="10"
          />
        </template>
      </v-list-item>
    </template>

    <template #selection="{ item }">
      <div class="d-flex align-center ga-2">
        <v-icon
          :icon="item.raw.icon"
          :color="item.raw.color"
          size="20"
        />

        <span>{{ item.raw.title }}</span>
      </div>
    </template>
  </v-select>
</template>