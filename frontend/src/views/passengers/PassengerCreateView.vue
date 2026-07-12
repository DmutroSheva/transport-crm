<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppPageHeader from '@/components/common/AppPageHeader.vue'
import PassengerForm from '@/components/passengers/PassengerForm.vue'

import { usePassengersStore } from '@/stores/passengers'

const router = useRouter()
const route = useRoute()
const passengersStore = usePassengersStore()

const saving = ref(false)
const errorMessage = ref('')

async function createPassenger(payload) {
  saving.value = true
  errorMessage.value = ''

  try {
    const passenger =
      await passengersStore.createPassenger(payload)

    if (route.query.returnTo === 'booking-create') {
  await router.push({
    name: 'booking-create',

    query: {
      passengerId: passenger.id,
    },
  })

  return
}

await router.push({
  name: 'passenger-details',

  params: {
    id: passenger.id,
  },

  query: {
    created: '1',
  },
})
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Не удалось создать пассажира'
  } finally {
    saving.value = false
  }
}

function cancel() {
  if (route.query.returnTo === 'booking-create') {
    router.push({
      name: 'booking-create',
    })

    return
  }

  router.push({
    name: 'passengers',
  })
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Новый пассажир"
      description="Создание карточки пассажира"
      :show-action="false"
    >
      <template #actions>
        <v-btn
          variant="tonal"
          color="secondary"
          prepend-icon="mdi-arrow-left"
          @click="cancel"
        >
          К списку пассажиров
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

    <PassengerForm
      submit-text="Создать пассажира"
      :loading="saving"
      @submit="createPassenger"
      @cancel="cancel"
    />
  </div>
</template>