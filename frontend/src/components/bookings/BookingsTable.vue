<script setup>
import StatusChip from '@/components/common/StatusChip.vue'

defineProps({
  bookings: {
    type: Array,
    default: () => [],
  },

  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'view',
  'edit',
  'delete',
])

const headers = [
  {
    title: 'Номер',
    key: 'number',
    sortable: true,
  },
  {
    title: 'Пассажир',
    key: 'passenger',
    sortable: false,
  },
  {
    title: 'Маршрут',
    key: 'route',
    sortable: true,
  },
  {
    title: 'Отправление',
    key: 'departure',
    sortable: false,
  },
  {
    title: 'Места',
    key: 'seats',
    sortable: false,
  },
  {
    title: 'Стоимость',
    key: 'totalPrice',
    sortable: true,
    align: 'end',
  },
  {
    title: 'Статус',
    key: 'status',
    sortable: true,
  },
  {
    title: 'Оплата',
    key: 'paymentStatus',
    sortable: true,
  },
  {
    title: '',
    key: 'actions',
    sortable: false,
    align: 'end',
  },
]

function formatPrice(value) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatDate(value) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('ru-RU').format(
    new Date(`${value}T00:00:00`),
  )
}
</script>

<template>
  <v-data-table
    :headers="headers"
    :items="bookings"
    :loading="loading"
    item-value="id"
    :items-per-page="10"
    :items-per-page-options="[5, 10, 20, 50]"
    hover
    class="bookings-table"
    no-data-text="Заявки не найдены"
    loading-text="Загрузка заявок..."
  >
    <template #item.number="{ item }">
      <v-btn
        variant="text"
        color="primary"
        class="px-0 font-weight-bold"
        @click="emit('view', item)"
      >
        {{ item.number }}
      </v-btn>
    </template>

    <template #item.passenger="{ item }">
      <div class="py-2">
        <div class="font-weight-medium">
          {{ item.passenger.fullName }}
        </div>

        <div class="text-caption text-medium-emphasis">
          {{ item.passenger.phone }}
        </div>
      </div>
    </template>

    <template #item.route="{ item }">
      <div class="route-cell">
        {{ item.route }}
      </div>
    </template>

    <template #item.departure="{ item }">
      <div>
        <div class="font-weight-medium">
          {{ formatDate(item.departureDate) }}
        </div>

        <div class="text-caption text-medium-emphasis">
          {{ item.departureTime }}
        </div>
      </div>
    </template>

    <template #item.seats="{ item }">
      <span>
        {{ item.seats.join(', ') }}
      </span>
    </template>

    <template #item.totalPrice="{ item }">
      <strong>
        {{ formatPrice(item.totalPrice) }}
      </strong>
    </template>

    <template #item.status="{ item }">
      <StatusChip :status="item.status" />
    </template>

    <template #item.paymentStatus="{ item }">
      <StatusChip :status="item.paymentStatus" />
    </template>

    <template #item.actions="{ item }">
      <v-menu location="bottom end">
        <template #activator="{ props }">
          <v-btn
            v-bind="props"
            icon="mdi-dots-vertical"
            variant="text"
            size="small"
          />
        </template>

        <v-list density="comfortable">
          <v-list-item
            prepend-icon="mdi-eye-outline"
            title="Просмотреть"
            @click="emit('view', item)"
          />

          <v-list-item
            prepend-icon="mdi-pencil-outline"
            title="Редактировать"
            @click="emit('edit', item)"
          />

          <v-divider />

          <v-list-item
            prepend-icon="mdi-delete-outline"
            title="Удалить"
            class="text-error"
            @click="emit('delete', item)"
          />
        </v-list>
      </v-menu>
    </template>
  </v-data-table>
</template>

<style scoped>
.bookings-table {
  background: transparent;
}

.route-cell {
  min-width: 150px;
  max-width: 240px;
  white-space: normal;
}
</style>
