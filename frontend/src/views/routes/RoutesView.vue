<script setup>
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppLoader from '@/components/common/AppLoader.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import AppSearchField from '@/components/common/AppSearchField.vue'

import RouteCard from '@/components/routes/RouteCard.vue'
import RoutesTable from '@/components/routes/RoutesTable.vue'

import { useRoutesStore } from '@/stores/routes'

const router = useRouter()
const { mdAndUp } = useDisplay()

const routesStore = useRoutesStore()

const {
  filteredRoutes,
  filters,
  loading,
  hasActiveFilters,
} = storeToRefs(routesStore)

const deleteDialog = ref(false)
const routeToDelete = ref(null)
const deleting = ref(false)

const countText = computed(() => {
  return `Найдено маршрутов: ${filteredRoutes.value.length}`
})

onMounted(() => {
  routesStore.fetchRoutes()
})

function createRoute() {
  router.push({
    name: 'route-create',
  })
}

function editRoute(route) {
  router.push({
    name: 'route-edit',
    params: {
      id: route.id,
    },
  })
}

function requestDeleteRoute(route) {
  routeToDelete.value = route
  deleteDialog.value = true
}

async function confirmDeleteRoute() {
  if (!routeToDelete.value) {
    return
  }

  deleting.value = true

  try {
    await routesStore.deleteRoute(routeToDelete.value.id)

    deleteDialog.value = false
    routeToDelete.value = null
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Маршруты"
      description="Направления, остановки и базовая стоимость"
      action-text="Создать маршрут"
      action-icon="mdi-map-marker-plus-outline"
      @action="createRoute"
    />

    <v-card class="app-card">
      <v-card-text class="pa-4">
        <v-row align="center">
          <v-col
            cols="12"
            lg="7"
          >
            <AppSearchField
              v-model="filters.search"
              placeholder="Код, город или остановка"
              :loading="loading"
            />
          </v-col>

          <v-col
            cols="12"
            sm="6"
            lg="2"
          >
            <v-select
              v-model="filters.active"
              label="Статус"
              clearable
              :items="[
                {
                  title: 'Активные',
                  value: true,
                },
                {
                  title: 'Неактивные',
                  value: false,
                },
              ]"
            />
          </v-col>

          <v-col
            cols="12"
            sm="6"
            lg="3"
          >
            <v-btn
              block
              variant="tonal"
              color="secondary"
              prepend-icon="mdi-filter-remove-outline"
              :disabled="!hasActiveFilters"
              @click="routesStore.resetFilters"
            >
              Сбросить фильтры
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <div class="routes-summary">
      <span class="text-body-2 text-medium-emphasis">
        {{ countText }}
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
      v-if="loading && !filteredRoutes.length"
      text="Загрузка маршрутов..."
      full-height
    />

    <template v-else-if="filteredRoutes.length">
      <v-card
        v-if="mdAndUp"
        class="app-card"
      >
        <RoutesTable
          :routes="filteredRoutes"
          :loading="loading"
          @edit="editRoute"
          @delete="requestDeleteRoute"
        />
      </v-card>

      <div
        v-else
        class="routes-mobile-list"
      >
        <RouteCard
          v-for="routeItem in filteredRoutes"
          :key="routeItem.id"
          :route="routeItem"
          @edit="editRoute"
          @delete="requestDeleteRoute"
        />
      </div>
    </template>

    <v-card
      v-else
      class="app-card"
    >
      <AppEmptyState
        icon="mdi-map-marker-off-outline"
        title="Маршруты не найдены"
        description="Измените параметры поиска или создайте новый маршрут."
        :action-text="
          hasActiveFilters
            ? 'Сбросить фильтры'
            : 'Создать маршрут'
        "
        :action-icon="
          hasActiveFilters
            ? 'mdi-filter-remove-outline'
            : 'mdi-map-marker-plus-outline'
        "
        @action="
          hasActiveFilters
            ? routesStore.resetFilters()
            : createRoute()
        "
      />
    </v-card>

    <AppConfirmDialog
      v-model="deleteDialog"
      title="Удалить маршрут?"
      :message="
        routeToDelete
          ? `Маршрут ${routeToDelete.departureCity} — ${routeToDelete.arrivalCity} будет удалён.`
          : ''
      "
      confirm-text="Удалить"
      confirm-color="error"
      :loading="deleting"
      @confirm="confirmDeleteRoute"
      @cancel="routeToDelete = null"
    />
  </div>
</template>

<style scoped>
.routes-summary {
  min-height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.routes-mobile-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 600px) and (max-width: 959px) {
  .routes-mobile-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>