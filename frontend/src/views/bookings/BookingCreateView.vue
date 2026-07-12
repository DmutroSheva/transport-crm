<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import AppPageHeader from '@/components/common/AppPageHeader.vue'
import BookingForm from '@/components/bookings/BookingForm.vue'

import { useBookingsStore } from '@/stores/bookings'

const router = useRouter()
const bookingsStore = useBookingsStore()

const saving = ref(false)
const errorMessage = ref('')

async function createBooking(payload) {
  saving.value = true
  errorMessage.value = ''

  try {
    const booking = await bookingsStore.createBooking(payload)

    await router.push({
      name: 'booking-details',
      params: {
        id: booking.id,
      },

      query: {
        created: '1',
      },
    })
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Не удалось создать заявку'
  } finally {
    saving.value = false
  }
}

function cancel() {
  router.push({
    name: 'bookings',
  })
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Новая заявка"
      description="Создание заявки на пассажирскую перевозку"
      :show-action="false"
    >
      <template #actions>
        <v-btn
          variant="tonal"
          color="secondary"
          prepend-icon="mdi-arrow-left"
          @click="cancel"
        >
          К списку заявок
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
      submit-text="Создать заявку"
      :loading="saving"
      :show-status="false"
      @submit="createBooking"
      @cancel="cancel"
    />
  </div>
</template>