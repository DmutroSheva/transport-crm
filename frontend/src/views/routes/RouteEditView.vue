<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import RouteForm from '@/components/routes/RouteForm.vue'

import { useRoutesStore } from '@/stores/routes'

const route = useRoute()
const router = useRouter()
const routesStore = useRoutesStore()

const initializing = ref(true)
const saving = ref(false)
const errorMessage = ref('')

const routeId = computed(() => Number(route.params.id))

const routeItem = computed(() => {
  return routesStore.getRouteById(routeId.value)
})

onMounted(async () => {
  try {
    await routesStore.fetchRoutes()
  } finally {
    initializing.value = false
  }
})

async function updateRoute(payload) {
  saving.value = true
  errorMessage.value = ''

  try {
    await routesStore.updateRoute(
      routeId.value,
      payload,
    )

    await router.push({
      name: 'routes',
    })
  } catch (error) {
    errorMessage.value =
      error instanceof Error
        ? error.message
        : 'Не удалось обновить маршрут'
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
    <AppLoader
      v-if="initializing"
      text="Загрузка маршрута..."
      full-height
    />

    <template v-else-if="routeItem">
      <AppPageHeader
        :title="
          `Редактирование: ${routeItem.departureCity} — ${routeItem.arrivalCity}`
        "
        description="Изменение параметров маршрута"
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

      <RouteForm
        :initial-data="routeItem"
        submit-text="Сохранить изменения"
        :loading="saving"
        @submit="updateRoute"
        @cancel="cancel"
      />
    </template>

    <v-card
      v-else
      class="app-card"
    >
      <AppEmptyState
        icon="mdi-map-marker-alert-outline"
        title="Маршрут не найден"
        description="Возможно, маршрут был удалён."
        action-text="Вернуться к маршрутам"
        action-icon="mdi-arrow-left"
        @action="cancel"
      />
    </v-card>
  </div>
</template>