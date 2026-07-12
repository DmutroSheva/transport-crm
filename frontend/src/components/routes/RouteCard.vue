<script setup>
import StatusChip from '@/components/common/StatusChip.vue'

defineProps({
  route: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'edit',
  'delete',
])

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

  if (!remainingMinutes) {
    return `${hours} ч`
  }

  return `${hours} ч ${remainingMinutes} мин`
}
</script>

<template>
  <v-card class="app-card route-card">
    <v-card-text class="pa-4">
      <div class="d-flex justify-space-between align-start ga-3">
        <div>
          <div class="text-caption text-medium-emphasis">
            {{ route.code }}
          </div>

          <div class="text-subtitle-1 font-weight-bold mt-1">
            {{ route.departureCity }}
            —
            {{ route.arrivalCity }}
          </div>
        </div>

        <StatusChip
          :status="route.active ? 'active' : 'inactive'"
        />
      </div>

      <v-divider class="my-4" />

      <div class="route-card__details">
        <div>
          <span class="route-card__label">
            Расстояние
          </span>

          <strong>{{ route.distance }} км</strong>
        </div>

        <div>
          <span class="route-card__label">
            Время
          </span>

          <strong>
            {{ formatDuration(route.durationMinutes) }}
          </strong>
        </div>

        <div>
          <span class="route-card__label">
            Стоимость
          </span>

          <strong>{{ formatPrice(route.basePrice) }}</strong>
        </div>

        <div>
          <span class="route-card__label">
            Остановок
          </span>

          <strong>{{ route.stops.length }}</strong>
        </div>
      </div>

      <div
        v-if="route.stops.length"
        class="route-card__stops mt-4"
      >
        <v-icon
          icon="mdi-map-marker-multiple-outline"
          size="18"
          color="primary"
        />

        <span>
          {{ route.stops.join(' → ') }}
        </span>
      </div>

      <div class="d-flex justify-end mt-4">
        <v-menu>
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
              @click="emit('edit', route)"
            />

            <v-divider />

            <v-list-item
              prepend-icon="mdi-delete-outline"
              title="Удалить"
              class="text-error"
              @click="emit('delete', route)"
            />
          </v-list>
        </v-menu>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.route-card__details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.route-card__details > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.route-card__label {
  color: var(--app-text-secondary);
  font-size: 11px;
}

.route-card__stops {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--app-text-secondary);
  font-size: 13px;
  line-height: 1.5;
}
</style>