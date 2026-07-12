<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import StatusChip from '@/components/common/StatusChip.vue'

import { usePassengersStore } from '@/stores/passengers'
import { useBookingsStore } from '@/stores/bookings'

const route = useRoute()
const router = useRouter()
const passengersStore = usePassengersStore()
const bookingsStore = useBookingsStore()

const initializing = ref(true)
const deleteDialog = ref(false)
const deleting = ref(false)

const passengerId = computed(() => Number(route.params.id))

const passenger = computed(() => {
  return passengersStore.getPassengerById(passengerId.value)
})

const successMessage = computed(() => {
  if (route.query.created === '1') {
    return 'Пассажир успешно создан.'
  }

  if (route.query.updated === '1') {
    return 'Данные пассажира успешно обновлены.'
  }

  return ''
})

const passengerBookings = computed(() => {
  return bookingsStore.bookings.filter((booking) => {
    return booking.passenger?.id === passengerId.value
  })
})

onMounted(async () => {
  try {
    await Promise.all([
  passengersStore.fetchPassengers(),
  bookingsStore.fetchBookings(),
])
  } finally {
    initializing.value = false
  }
})

function formatDate(value) {
  if (!value) {
    return '—'
  }

  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'long',
  }).format(new Date(`${value}T00:00:00`))
}

function formatMoney(value) {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(value ?? 0)
}
function createBooking() {
  router.push({
    name: 'booking-create',

    query: {
      passengerId: passengerId.value,
    },
  })
}
function editPassenger() {
  router.push({
    name: 'passenger-edit',
    params: {
      id: passengerId.value,
    },
  })
}

function returnToList() {
  router.push({
    name: 'passengers',
  })
}

async function deletePassenger() {
  deleting.value = true

  try {
    await passengersStore.deletePassenger(passengerId.value)

    await router.push({
      name: 'passengers',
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
      text="Загрузка пассажира..."
      full-height
    />

    <template v-else-if="passenger">
      <AppPageHeader
        :title="passenger.fullName"
        description="Карточка пассажира"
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
  color="success"
  prepend-icon="mdi-clipboard-plus-outline"
  @click="createBooking"
>
  Создать заявку
</v-btn>

          <v-btn
            variant="tonal"
            color="primary"
            prepend-icon="mdi-pencil-outline"
            @click="editPassenger"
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
              <div class="d-flex align-center justify-space-between">
                <span class="text-subtitle-1 font-weight-bold">
                  Контактная информация
                </span>

                <StatusChip
                  :status="passenger.active ? 'active' : 'inactive'"
                />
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
                    Телефон
                  </div>

                  <a
                    :href="`tel:${passenger.phone}`"
                    class="detail-value text-primary"
                  >
                    {{ passenger.phone }}
                  </a>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Email
                  </div>

                  <a
                    v-if="passenger.email"
                    :href="`mailto:${passenger.email}`"
                    class="detail-value text-primary"
                  >
                    {{ passenger.email }}
                  </a>

                  <div
                    v-else
                    class="detail-value"
                  >
                    Не указан
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Дата рождения
                  </div>

                  <div class="detail-value">
                    {{ formatDate(passenger.birthDate) }}
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Город
                  </div>

                  <div class="detail-value">
                    {{ passenger.city || '—' }}
                  </div>
                </v-col>

                <v-col
                  cols="12"
                  sm="6"
                >
                  <div class="detail-label">
                    Документ
                  </div>

                  <div class="detail-value">
                    {{ passenger.documentNumber || '—' }}
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <v-card class="app-card mt-5">
            <v-card-title class="pa-4 pa-md-5">
              <span class="text-subtitle-1 font-weight-bold">
                Комментарий
              </span>
            </v-card-title>

            <v-card class="app-card mt-5">
  <v-card-title class="pa-4 pa-md-5">
    <div class="d-flex align-center justify-space-between ga-3">
      <div class="d-flex align-center ga-3">
        <v-avatar
          color="info"
          variant="tonal"
        >
          <v-icon icon="mdi-bus-clock" />
        </v-avatar>

        <div>
          <div class="text-subtitle-1 font-weight-bold">
            История заявок
          </div>

          <div class="text-caption text-medium-emphasis">
            Всего заявок: {{ passengerBookings.length }}
          </div>
        </div>
      </div>

      <v-btn
        variant="text"
        color="primary"
        prepend-icon="mdi-plus"
        @click="createBooking"
      >
        Новая заявка
      </v-btn>
    </div>
  </v-card-title>

  <v-divider />

  <v-list
    v-if="passengerBookings.length"
    lines="three"
  >
    <template
      v-for="(booking, index) in passengerBookings"
      :key="booking.id"
    >
      <v-list-item
        :title="booking.route"
        :subtitle="
          `${booking.departureDate} · ${booking.departureTime} · ${booking.number}`
        "
        prepend-icon="mdi-ticket-confirmation-outline"
        @click="
          router.push({
            name: 'booking-details',
            params: {
              id: booking.id,
            },
          })
        "
      >
        <template #append>
          <StatusChip :status="booking.status" />
        </template>
      </v-list-item>

      <v-divider
        v-if="index < passengerBookings.length - 1"
      />
    </template>
  </v-list>

  <AppEmptyState
    v-else
    icon="mdi-bus-alert"
    title="Поездок пока нет"
    description="Для этого пассажира ещё не создано ни одной заявки."
    action-text="Создать заявку"
    @action="createBooking"
  />
</v-card>

            <v-divider />

            <v-card-text class="pa-4 pa-md-5">
              {{ passenger.comment || 'Комментарий отсутствует.' }}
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
                Статистика
              </span>
            </v-card-title>

            <v-divider />

            <v-list density="comfortable">
              <v-list-item
                prepend-icon="mdi-bus-check"
                title="Всего поездок"
                :subtitle="String(passenger.tripsCount)"
              />

              <v-list-item
                prepend-icon="mdi-close-circle-outline"
                title="Отменено поездок"
                :subtitle="String(passenger.cancelledTripsCount)"
              />

              <v-list-item
                prepend-icon="mdi-cash-alert"
                title="Задолженность"
                :subtitle="formatMoney(passenger.debt)"
              />
            </v-list>
          </v-card>
        </v-col>
      </v-row>

      <AppConfirmDialog
        v-model="deleteDialog"
        title="Удалить пассажира?"
        :message="`Карточка пассажира ${passenger.fullName} будет удалена.`"
        confirm-text="Удалить"
        confirm-color="error"
        :loading="deleting"
        @confirm="deletePassenger"
      />
    </template>

    <v-card
      v-else
      class="app-card"
    >
      <AppEmptyState
        icon="mdi-account-alert-outline"
        title="Пассажир не найден"
        description="Возможно, карточка была удалена."
        action-text="Вернуться к пассажирам"
        @action="returnToList"
      />
    </v-card>
  </div>
</template>

<style scoped>
.detail-label {
  color: var(--app-text-secondary);
  font-size: 12px;
}

.detail-value {
  margin-top: 5px;
  font-size: 15px;
  font-weight: 600;
}
</style>