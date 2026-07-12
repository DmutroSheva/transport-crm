<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import AppPageHeader from '@/components/common/AppPageHeader.vue'
import RouteForm from '@/components/routes/RouteForm.vue'

import { useRoutesStore } from '@/stores/routes'

const router = useRouter()
const routesStore = useRoutesStore()

const saving = ref(false)
const errorMessage = ref('')

async function createRoute(payload) {
  saving.value = true
  errorMessage.value = ''

  try {
    await routesStore.createRoute(payload)

    await router.push({
      name: 'routes',
    })
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Не удалось создать маршрут'
  } finally {
    saving.value = false
  }
}

function cancel() {
  router.push({
    name: 'routes',
  })
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Новый маршрут"
      description="Создание направления пассажирских перевозок"
      :show-action="false"
    >
      <template #actions>
        <v-btn
          variant="tonal"
          color="secondary"
          prepend-icon="mdi-arrow-left"
          @click="cancel"
        >
          К списку маршрутов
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

    <RouteForm
      submit-text="Создать маршрут"
      :loading="saving"
      @submit="createRoute"
      @cancel="cancel"
    />
  </div>
</template>