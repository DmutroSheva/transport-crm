<script setup>
import { computed } from 'vue'

import AppSearchField from '@/components/common/AppSearchField.vue'

import {
  bookingStatuses,
  paymentStatuses,
} from '@/constants/bookingStatuses'

const props = defineProps({
  search: {
    type: String,
    default: '',
  },

  status: {
    type: String,
    default: null,
  },

  paymentStatus: {
    type: String,
    default: null,
  },

  departureDate: {
    type: String,
    default: null,
  },

  loading: {
    type: Boolean,
    default: false,
  },

  hasActiveFilters: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'update:search',
  'update:status',
  'update:paymentStatus',
  'update:departureDate',
  'reset',
])

const searchModel = computed({
  get: () => props.search,
  set: (value) => emit('update:search', value),
})

const statusModel = computed({
  get: () => props.status,
  set: (value) => emit('update:status', value),
})

const paymentStatusModel = computed({
  get: () => props.paymentStatus,
  set: (value) => emit('update:paymentStatus', value),
})

const departureDateModel = computed({
  get: () => props.departureDate,
  set: (value) => emit('update:departureDate', value),
})
</script>

<template>
  <v-card class="app-card">
    <v-card-text class="pa-4">
      <v-row align="center">
        <v-col
          cols="12"
          lg="4"
        >
          <AppSearchField
            v-model="searchModel"
            placeholder="Номер, пассажир, телефон или маршрут"
            :loading="loading"
          />
        </v-col>

        <v-col
          cols="12"
          sm="6"
          lg="2"
        >
          <v-select
            v-model="statusModel"
            :items="bookingStatuses"
            item-title="title"
            item-value="value"
            label="Статус заявки"
            clearable
          />
        </v-col>

        <v-col
          cols="12"
          sm="6"
          lg="2"
        >
          <v-select
            v-model="paymentStatusModel"
            :items="paymentStatuses"
            item-title="title"
            item-value="value"
            label="Статус оплаты"
            clearable
          />
        </v-col>

        <v-col
          cols="12"
          sm="6"
          lg="2"
        >
          <v-text-field
            v-model="departureDateModel"
            label="Дата отправления"
            type="date"
            clearable
          />
        </v-col>

        <v-col
          cols="12"
          sm="6"
          lg="2"
        >
          <v-btn
            variant="tonal"
            color="secondary"
            prepend-icon="mdi-filter-remove-outline"
            block
            :disabled="!hasActiveFilters"
            @click="emit('reset')"
          >
            Сбросить
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>