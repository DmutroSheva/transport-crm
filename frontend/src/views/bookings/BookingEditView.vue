<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import BookingForm from '@/components/bookings/BookingForm.vue'

import { useBookingsStore } from '@/stores/bookings'

const route = useRoute()
const router = useRouter()
const bookingsStore = useBookingsStore()

const initializing = ref(true)
const saving = ref(false)
const errorMessage = ref('')

const bookingId = computed(() => Number(route.params.id))

const booking = computed(() => {
  return bookingsStore.getBookingById(bookingId.value)
})

onMounted(async () => {
  try {
    await bookingsStore.fetchBookings()
  } finally {
    initializing.value = false
  }
})

async function updateBooking(payload) {
  saving.value = true
  errorMessage.value = ''

  try {
    const updatedBooking = await bookingsStore.updateBooking(
      bookingId.value,
      payload,
    )

    await router.push({
      name: 'booking-details',
      params: {
        id: updatedBooking.id,
      },

      query: {
        updated: '1',
      },
    })
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Не удалось обновить заявку'
  } finally {
    saving.value = false
  }
}

function cancel() {
  router.push({
    name: 'booking-details',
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
        :title="`Редактирование ${booking.number}`"
        description="Изменение данных заявки пассажира"
        :show-action="false"
      >
        <template #actions>
          <v-btn
            variant="tonal"
            color="secondary"
            prepend-icon="mdi-arrow-left"
            @click="cancel"
          >
            Назад
          </v-btn>
        </template>
      </AppPageHeader>

      <v-alert
        v-if="errorMessage"
        type="error"
        variant="tonal"
        closable
        class="mb-5"
        @click:close="errorMessage = ''"
      >
        {{ errorMessage }}
      </v-alert>

      <BookingForm
        :initial-data="booking"
        submit-text="Сохранить изменения"
        :loading="saving"
        @submit="updateBooking"
        @cancel="cancel"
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