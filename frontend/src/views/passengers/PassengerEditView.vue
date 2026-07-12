<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import PassengerForm from '@/components/passengers/PassengerForm.vue'

import { usePassengersStore } from '@/stores/passengers'

const route = useRoute()
const router = useRouter()
const passengersStore = usePassengersStore()

const initializing = ref(true)
const saving = ref(false)
const errorMessage = ref('')

const passengerId = computed(() => Number(route.params.id))

const passenger = computed(() => {
  return passengersStore.getPassengerById(passengerId.value)
})

onMounted(async () => {
  try {
    await passengersStore.fetchPassengers()
  } finally {
    initializing.value = false
  }
})

async function updatePassenger(payload) {
  saving.value = true
  errorMessage.value = ''

  try {
    const updatedPassenger =
      await passengersStore.updatePassenger(
        passengerId.value,
        payload,
      )

    await router.push({
      name: 'passenger-details',
      params: {
        id: updatedPassenger.id,
      },

      query: {
        updated: '1',
      },
    })
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Не удалось обновить пассажира'
  } finally {
    saving.value = false
  }
}

function cancel() {
  router.push({
    name: 'passenger-details',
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
        :title="`Редактирование: ${passenger.fullName}`"
        description="Изменение данных пассажира"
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

      <PassengerForm
        :initial-data="passenger"
        submit-text="Сохранить изменения"
        :loading="saving"
        @submit="updatePassenger"
        @cancel="cancel"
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