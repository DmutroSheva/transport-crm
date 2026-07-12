<script setup>
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'

import BookingCard from '@/components/bookings/BookingCard.vue'
import BookingFilters from '@/components/bookings/BookingFilters.vue'
import BookingsTable from '@/components/bookings/BookingsTable.vue'

import { useBookingsStore } from '@/stores/bookings'

const router = useRouter()
const { mdAndUp } = useDisplay()


const bookingsStore = useBookingsStore()

const {
  filteredBookings,
  loading,
  filters,
  hasActiveFilters,
} = storeToRefs(bookingsStore)

const deleteDialog = ref(false)
const bookingToDelete = ref(null)
const deleting = ref(false)

const bookingsCountText = computed(() => {
  const count = filteredBookings.value.length

  return `Найдено заявок: ${count}`
})

onMounted(() => {
  bookingsStore.fetchBookings()
})

function createBooking() {
  router.push({
    name: 'booking-create',
  })
}

function viewBooking(booking) {
  router.push({
    name: 'booking-details',
    params: {
      id: booking.id,
    },
  })
}

function editBooking(booking) {
  router.push({
    name: 'booking-edit',
    params: {
      id: booking.id,
    },
  })
}
function requestDeleteBooking(booking) {
  bookingToDelete.value = booking
  deleteDialog.value = true
}

async function confirmDeleteBooking() {
  if (!bookingToDelete.value) {
    return
  }

  deleting.value = true

  try {
    await bookingsStore.deleteBooking(bookingToDelete.value.id)

    deleteDialog.value = false
    bookingToDelete.value = null
  } finally {
    deleting.value = false
  }
}

function cancelDeleteBooking() {
  bookingToDelete.value = null
}

function resetFilters() {
  bookingsStore.resetFilters()
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Заявки"
      description="Управление заявками пассажиров"
      action-text="Новая заявка"
      action-icon="mdi-plus"
      @action="createBooking"
    />

    <BookingFilters
      v-model:search="filters.search"
      v-model:status="filters.status"
      v-model:payment-status="filters.paymentStatus"
      v-model:departure-date="filters.departureDate"
      :loading="loading"
      :has-active-filters="hasActiveFilters"
      @reset="resetFilters"
    />

    <div class="bookings-summary">
      <span class="text-body-2 text-medium-emphasis">
        {{ bookingsCountText }}
      </span>

      <v-chip
        v-if="hasActiveFilters"
        color="primary"
        variant="tonal"
        size="small"
        prepend-icon="mdi-filter-outline"
      >
        Применены фильтры
      </v-chip>
    </div>

    <AppLoader
      v-if="loading && !filteredBookings.length"
      text="Загрузка заявок..."
      full-height
    />

    <template v-else-if="filteredBookings.length">
      <v-card
        v-if="mdAndUp"
        class="app-card"
      >
        <BookingsTable
          :bookings="filteredBookings"
          :loading="loading"
          @view="viewBooking"
          @edit="editBooking"
          @delete="requestDeleteBooking"
        />
      </v-card>

      <div
        v-else
        class="bookings-mobile-list"
      >
        <BookingCard
          v-for="booking in filteredBookings"
          :key="booking.id"
          :booking="booking"
          @view="viewBooking"
          @edit="editBooking"
          @delete="requestDeleteBooking"
        />
      </div>
    </template>

    <v-card
      v-else
      class="app-card"
    >
      <AppEmptyState
        icon="mdi-clipboard-text-search-outline"
        title="Заявки не найдены"
        description="Попробуйте изменить параметры поиска или сбросить фильтры."
        :action-text="hasActiveFilters ? 'Сбросить фильтры' : 'Создать заявку'"
        :action-icon="
          hasActiveFilters
            ? 'mdi-filter-remove-outline'
            : 'mdi-plus'
        "
        @action="
          hasActiveFilters
            ? resetFilters()
            : createBooking()
        "
      />
    </v-card>

    <AppConfirmDialog
      v-model="deleteDialog"
      title="Удалить заявку?"
      :message="
        bookingToDelete
          ? `Заявка ${bookingToDelete.number} пассажира ${bookingToDelete.passenger.fullName} будет удалена.`
          : ''
      "
      confirm-text="Удалить"
      confirm-color="error"
      :loading="deleting"
      @confirm="confirmDeleteBooking"
      @cancel="cancelDeleteBooking"
    />
  </div>
</template>

<style scoped>
.bookings-summary {
  min-height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.bookings-mobile-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 600px) and (max-width: 959px) {
  .bookings-mobile-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>