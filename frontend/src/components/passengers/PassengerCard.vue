<script setup>
import StatusChip from '@/components/common/StatusChip.vue'

defineProps({
  passenger: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'view',
  'edit',
  'delete',
])

function formatMoney(value) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(value ?? 0)
}
</script>

<template>
  <v-card
    class="app-card passenger-card"
    @click="emit('view', passenger)"
  >
    <v-card-text class="pa-4">
      <div class="d-flex justify-space-between align-start ga-3">
        <div class="d-flex align-center ga-3">
          <v-avatar
            color="primary"
            variant="tonal"
            size="44"
          >
            <v-icon icon="mdi-account-outline" />
          </v-avatar>

          <div>
            <div class="font-weight-bold">
              {{ passenger.fullName }}
            </div>

            <div class="text-caption text-medium-emphasis mt-1">
              {{ passenger.phone }}
            </div>
          </div>
        </div>

        <StatusChip
          :status="passenger.active ? 'active' : 'inactive'"
        />
      </div>

      <v-divider class="my-4" />

      <div class="passenger-card__details">
        <div>
          <span class="detail-label">Город</span>
          <strong>{{ passenger.city || '—' }}</strong>
        </div>

        <div>
          <span class="detail-label">Поездок</span>
          <strong>{{ passenger.tripsCount }}</strong>
        </div>

        <div>
          <span class="detail-label">Отмен</span>
          <strong>{{ passenger.cancelledTripsCount }}</strong>
        </div>

        <div>
          <span class="detail-label">Задолженность</span>

          <strong
            :class="{
              'text-error': passenger.debt > 0,
            }"
          >
            {{ formatMoney(passenger.debt) }}
          </strong>
        </div>
      </div>

      <div class="d-flex justify-space-between align-center mt-4">
        <div class="text-caption text-medium-emphasis">
          {{ passenger.email || 'Email не указан' }}
        </div>

        <v-menu>
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              icon="mdi-dots-vertical"
              variant="text"
              size="small"
              @click.stop
            />
          </template>

          <v-list density="comfortable">
            <v-list-item
              prepend-icon="mdi-eye-outline"
              title="Просмотреть"
              @click="emit('view', passenger)"
            />

            <v-list-item
              prepend-icon="mdi-pencil-outline"
              title="Редактировать"
              @click="emit('edit', passenger)"
            />

            <v-divider />

            <v-list-item
              prepend-icon="mdi-delete-outline"
              title="Удалить"
              class="text-error"
              @click="emit('delete', passenger)"
            />
          </v-list>
        </v-menu>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.passenger-card {
  cursor: pointer;
  transition:
    transform var(--app-transition),
    box-shadow var(--app-transition);
}

.passenger-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--app-shadow-medium);
}

.passenger-card__details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.passenger-card__details > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  color: var(--app-text-secondary);
  font-size: 11px;
}
</style>