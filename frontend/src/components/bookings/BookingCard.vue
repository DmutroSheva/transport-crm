<script setup>
import StatusChip from '@/components/common/StatusChip.vue'

defineProps({
  booking: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits([
  'view',
  'edit',
  'delete',
])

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
  <v-card
    class="app-card booking-card"
    @click="emit('view', booking)"
  >
    <v-card-text class="pa-4">
      <div class="d-flex justify-space-between align-start ga-3">
        <div>
          <div class="text-caption text-medium-emphasis">
            {{ booking.number }}
          </div>

          <div class="text-subtitle-1 font-weight-bold mt-1">
            {{ booking.passenger.fullName }}
          </div>

          <div class="text-body-2 text-medium-emphasis mt-1">
            {{ booking.passenger.phone }}
          </div>
        </div>

        <StatusChip :status="booking.status" />
      </div>

      <v-divider class="my-4" />

      <div class="booking-card__route">
        <v-icon
          icon="mdi-map-marker-path"
          color="primary"
          size="20"
        />

        <span>
          {{ booking.route }}
        </span>
      </div>

      <div class="booking-card__details mt-4">
        <div>
          <span class="booking-card__label">Дата</span>
          <strong>{{ formatDate(booking.departureDate) }}</strong>
        </div>

        <div>
          <span class="booking-card__label">Время</span>
          <strong>{{ booking.departureTime }}</strong>
        </div>

        <div>
          <span class="booking-card__label">Места</span>
          <strong>{{ booking.seats.join(', ') }}</strong>
        </div>

        <div>
          <span class="booking-card__label">Стоимость</span>
          <strong>{{ formatPrice(booking.totalPrice) }}</strong>
        </div>
      </div>

      <div class="d-flex justify-space-between align-center mt-4">
        <StatusChip :status="booking.paymentStatus" />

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
              @click="emit('view', booking)"
            />

            <v-list-item
              prepend-icon="mdi-pencil-outline"
              title="Редактировать"
              @click="emit('edit', booking)"
            />

            <v-list-item
              prepend-icon="mdi-delete-outline"
              title="Удалить"
              class="text-error"
              @click="emit('delete', booking)"
            />
          </v-list>
        </v-menu>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.booking-card {
  cursor: pointer;
  transition:
    transform var(--app-transition),
    box-shadow var(--app-transition);
}

.booking-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--app-shadow-medium);
}

.booking-card__route {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
}

.booking-card__details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.booking-card__details > div {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.booking-card__label {
  color: var(--app-text-secondary);
  font-size: 11px;
}
</style>