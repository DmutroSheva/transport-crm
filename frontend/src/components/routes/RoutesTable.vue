<script setup>
import StatusChip from '@/components/common/StatusChip.vue'

defineProps({
  routes: {
    type: Array,
    default: () => [],
  },

  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'edit',
  'delete',
])

const headers = [
  {
    title: 'Код',
    key: 'code',
    sortable: true,
  },
  {
    title: 'Маршрут',
    key: 'routeName',
    sortable: false,
  },
  {
    title: 'Остановки',
    key: 'stops',
    sortable: false,
  },
  {
    title: 'Расстояние',
    key: 'distance',
    sortable: true,
    align: 'end',
  },
  {
    title: 'Продолжительность',
    key: 'durationMinutes',
    sortable: true,
  },
  {
    title: 'Цена',
    key: 'basePrice',
    sortable: true,
    align: 'end',
  },
  {
    title: 'Статус',
    key: 'active',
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
  }).format(value ?? 0)
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  return remainingMinutes
    ? `${hours} ч ${remainingMinutes} мин`
    : `${hours} ч`
}
</script>

<template>
  <v-data-table
    :headers="headers"
    :items="routes"
    :loading="loading"
    item-value="id"
    :items-per-page="10"
    :items-per-page-options="[5, 10, 20, 50]"
    hover
    no-data-text="Маршруты не найдены"
    loading-text="Загрузка маршрутов..."
  >
    <template #item.code="{ item }">
      <v-chip
        size="small"
        variant="tonal"
        color="primary"
      >
        {{ item.code }}
      </v-chip>
    </template>

    <template #item.routeName="{ item }">
      <div class="py-2">
        <div class="font-weight-bold">
          {{ item.departureCity }}
          —
          {{ item.arrivalCity }}
        </div>

        <div class="text-caption text-medium-emphasis">
          {{ item.description || 'Описание отсутствует' }}
        </div>
      </div>
    </template>

    <template #item.stops="{ item }">
      <div class="stops-cell">
        {{ item.stops.length
          ? item.stops.join(' → ')
          : 'Без промежуточных остановок'
        }}
      </div>
    </template>

    <template #item.distance="{ item }">
      {{ item.distance }} км
    </template>

    <template #item.durationMinutes="{ item }">
      {{ formatDuration(item.durationMinutes) }}
    </template>

    <template #item.basePrice="{ item }">
      <strong>
        {{ formatPrice(item.basePrice) }}
      </strong>
    </template>

    <template #item.active="{ item }">
      <StatusChip
        :status="item.active ? 'active' : 'inactive'"
      />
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
.stops-cell {
  min-width: 180px;
  max-width: 300px;
  white-space: normal;
}
</style>