<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import StatusChip from '@/components/common/StatusChip.vue'

import { useBookingsStore } from '@/stores/bookings'

const route = useRoute()
const router = useRouter()
const bookingsStore = useBookingsStore()

const initializing = ref(true)
const deleteDialog = ref(false)
const deleting = ref(false)

const bookingId = computed(() => Number(route.params.id))

const booking = computed(() => {
  return bookingsStore.getBookingById(bookingId.value)
})

const successMessage = computed(() => {
  if (route.query.created === '1') {
    return 'Заявка успешно создана.'
  }

  if (route.query.updated === '1') {
    return 'Изменения успешно сохранены.'
  }

  return ''
})

onMounted(async () => {
  try {
    await bookingsStore.fetchBookings()
  } finally {
    initializing.value = false
  }
})

function formatPrice(value) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(value ?? 0)
}

function formatDate(value) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'long',
  }).format(new Date(`${value}T00:00:00`))
}

function formatDateTime(value) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function editBooking() {
  router.push({
    name: 'booking-edit',
    params: {
      id: bookingId.value,
    },
  })
}

function returnToList() {
  router.push({
    name: 'bookings',
  })
}

async function deleteBooking() {
  deleting.value = true

  try {
    await bookingsStore.deleteBooking(bookingId.value)

    await router.push({
      name: 'bookings',
    })
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="page">
    <AppLoader
      v-if="initializing"
      text="Загрузка заявки..."
      full-height
    />

    <template v-else-if="booking">
      <AppPageHeader
        :title="booking.number"
        :description="`Создана: ${formatDateTime(booking.createdAt)}`"
        :show-action="false"
      >
        <template #actions>
          <v-btn
            variant="tonal"
            color="secondary"
            prepend-icon="mdi-arrow-left"
            @click="returnToList"
          >
            К списку
          </v-btn>

          <v-btn
            variant="tonal"
            color="primary"
            prepend-icon="mdi-pencil-outline"
            @click="editBooking"
          >
            Редактировать
          </v-btn>

          <v-btn
            variant="tonal"
            color="error"
            prepend-icon="mdi-delete-outline"
            @click="deleteDialog = true"
          >
            Удалить
          </v-btn>
        </template>
      </AppPageHeader>

      <v-alert
        v-if="successMessage"
        type="success"
        variant="tonal"
        closable
        class="mb-5"
      >
        {{ successMessage }}
      </v-alert>

      <v-row>
        <v-col
          cols="12"
          lg="8"
        >
          <v-card class="app-card">
            <v-card-title class="pa-4 pa-md-5">
              <div class="d-flex align-center justify-space-between ga-3">
                <div class="d-flex align-center ga-3">
                  <v-avatar
                    color="primary"
                    variant="tonal"
                  >
                    <v-icon icon="mdi-account-outline" />
                  </v-avatar>

                  <span class="text-subtitle-1 font-weight-bold">
                    Пассажир
                  </span>
                </div>

                <StatusChip :status="booking.status" />
              </div>
            </v-card-title>

            <v-divider />

            <v-card-text class="pa-4 pa-md-5">
              <v-row>
                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    ФИО
                  </div>

                  <div class="detail-value">
                    {{ booking.passenger.fullName }}
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Телефон
                  </div>

                  <a
                    :href="`tel:${booking.passenger.phone}`"
                    class="detail-value text-primary"
                  >
                    {{ booking.passenger.phone }}
                  </a>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <v-card class="app-card mt-5">
            <v-card-title class="pa-4 pa-md-5">
              <div class="d-flex align-center ga-3">
                <v-avatar
                  color="info"
                  variant="tonal"
                >
                  <v-icon icon="mdi-map-marker-path" />
                </v-avatar>

                <span class="text-subtitle-1 font-weight-bold">
                  Поездка
                </span>
              </div>
            </v-card-title>

            <v-divider />

            <v-card-text class="pa-4 pa-md-5">
              <div class="route-title">
                {{ booking.route }}
              </div>

              <v-row class="mt-2">
                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Дата отправления
                  </div>

                  <div class="detail-value">
                    {{ formatDate(booking.departureDate) }}
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Время
                  </div>

                  <div class="detail-value">
                    {{ booking.departureTime }}
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Место посадки
                  </div>

                  <div class="detail-value">
                    {{ booking.pickupLocation }}
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Место высадки
                  </div>

                  <div class="detail-value">
                    {{ booking.dropoffLocation }}
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <v-card class="app-card mt-5">
            <v-card-title class="pa-4 pa-md-5">
              <div class="d-flex align-center ga-3">
                <v-avatar
                  color="warning"
                  variant="tonal"
                >
                  <v-icon icon="mdi-comment-text-outline" />
                </v-avatar>

                <span class="text-subtitle-1 font-weight-bold">
                  Комментарий
                </span>
              </div>
            </v-card-title>

            <v-divider />

            <v-card-text class="pa-4 pa-md-5">
              <p class="comment-text">
                {{ booking.comment || 'Комментарий отсутствует.' }}
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col
          cols="12"
          lg="4"
        >
          <v-card class="app-card">
            <v-card-title class="pa-4 pa-md-5">
              <span class="text-subtitle-1 font-weight-bold">
                Сводка
              </span>
            </v-card-title>

            <v-divider />

            <v-list density="comfortable">
              <v-list-item
                prepend-icon="mdi-seat-passenger"
                title="Места"
                :subtitle="booking.seats.join(', ')"
              />

              <v-list-item
                prepend-icon="mdi-account-multiple-outline"
                title="Пассажиров"
                :subtitle="String(booking.passengerCount)"
              />

              <v-list-item
                prepend-icon="mdi-cash"
                title="Стоимость"
                :subtitle="formatPrice(booking.totalPrice)"
              />

              <v-list-item
                prepend-icon="mdi-account-tie-outline"
                title="Оператор"
                :subtitle="booking.operator"
              />
            </v-list>

            <v-divider />

            <v-card-text class="pa-4">
              <div class="detail-label mb-2">
                Статус оплаты
              </div>

              <StatusChip :status="booking.paymentStatus" />
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <AppConfirmDialog
        v-model="deleteDialog"
        title="Удалить заявку?"
        :message="`Заявка ${booking.number} будет удалена без возможности восстановления.`"
        confirm-text="Удалить"
        confirm-color="error"
        :loading="deleting"
        @confirm="deleteBooking"
      />
    </template>

    <v-card
      v-else
      class="app-card"
    >
      <AppEmptyState
        icon="mdi-file-document-alert-outline"
        title="Заявка не найдена"
        description="Возможно, заявка была удалена или указан неправильный адрес."
        action-text="Вернуться к заявкам"
        action-icon="mdi-arrow-left"
        @action="returnToList"
      />
    </v-card>
  </div>
</template>

<style scoped>
.detail-label {
  color: var(--app-text-secondary);
  font-size: 12px;
  line-height: 1.4;
}

.detail-value {
  margin-top: 5px;
  color: var(--app-text-primary);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
}

.route-title {
  color: var(--app-text-primary);
  font-size: 20px;
  font-weight: 700;
}

.comment-text {
  margin: 0;
  color: var(--app-text-primary);
  font-size: 14px;
  line-height: 1.7;
  white-space: pre-wrap;
}
</style>