<script setup>
import StatusChip from '@/components/common/StatusChip.vue'

defineProps({
  passengers: {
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
    title: 'Пассажир',
    key: 'fullName',
    sortable: true,
  },
  {
    title: 'Контакты',
    key: 'contacts',
    sortable: false,
  },
  {
    title: 'Город',
    key: 'city',
    sortable: true,
  },
  {
    title: 'Поездки',
    key: 'tripsCount',
    sortable: true,
    align: 'center',
  },
  {
    title: 'Отмены',
    key: 'cancelledTripsCount',
    sortable: true,
    align: 'center',
  },
  {
    title: 'Задолженность',
    key: 'debt',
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

function formatMoney(value) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(value ?? 0)
}
</script>

<template>
  <v-data-table
    :headers="headers"
    :items="passengers"
    :loading="loading"
    item-value="id"
    :items-per-page="10"
    :items-per-page-options="[5, 10, 20, 50]"
    hover
    no-data-text="Пассажиры не найдены"
    loading-text="Загрузка пассажиров..."
  >
    <template #item.fullName="{ item }">
      <v-btn
        variant="text"
        color="primary"
        class="px-0 font-weight-bold"
        @click="emit('view', item)"
      >
        {{ item.fullName }}
      </v-btn>
    </template>

    <template #item.contacts="{ item }">
      <div class="py-2">
        <div>
          {{ item.phone }}
        </div>

        <div class="text-caption text-medium-emphasis">
          {{ item.email || 'Email не указан' }}
        </div>
      </div>
    </template>

    <template #item.city="{ item }">
      {{ item.city || '—' }}
    </template>

    <template #item.debt="{ item }">
      <strong
        :class="{
          'text-error': item.debt > 0,
        }"
      >
        {{ formatMoney(item.debt) }}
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