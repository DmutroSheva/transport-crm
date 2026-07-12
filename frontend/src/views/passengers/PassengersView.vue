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

import PassengerCard from '@/components/passengers/PassengerCard.vue'
import PassengersTable from '@/components/passengers/PassengersTable.vue'

import { usePassengersStore } from '@/stores/passengers'

const router = useRouter()
const { mdAndUp } = useDisplay()

const passengersStore = usePassengersStore()

const {
  filteredPassengers,
  filters,
  loading,
  hasActiveFilters,
} = storeToRefs(passengersStore)

const deleteDialog = ref(false)
const passengerToDelete = ref(null)
const deleting = ref(false)

const countText = computed(() => {
  return `Найдено пассажиров: ${filteredPassengers.value.length}`
})

onMounted(() => {
  passengersStore.fetchPassengers()
})

function createPassenger() {
  router.push({
    name: 'passenger-create',
  })
}

function viewPassenger(passenger) {
  router.push({
    name: 'passenger-details',
    params: {
      id: passenger.id,
    },
  })
}

function editPassenger(passenger) {
  router.push({
    name: 'passenger-edit',
    params: {
      id: passenger.id,
    },
  })
}

function requestDeletePassenger(passenger) {
  passengerToDelete.value = passenger
  deleteDialog.value = true
}

async function confirmDeletePassenger() {
  if (!passengerToDelete.value) {
    return
  }

  deleting.value = true

  try {
    await passengersStore.deletePassenger(
      passengerToDelete.value.id,
    )

    deleteDialog.value = false
    passengerToDelete.value = null
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Пассажиры"
      description="Карточки пассажиров и история поездок"
      action-text="Добавить пассажира"
      action-icon="mdi-account-plus-outline"
      @action="createPassenger"
    />

    <v-card class="app-card">
      <v-card-text class="pa-4">
        <v-row align="center">
          <v-col
            cols="12"
            lg="5"
          >
            <AppSearchField
              v-model="filters.search"
              placeholder="Имя, телефон, email, город или документ"
              :loading="loading"
            />
          </v-col>

          <v-col
            cols="12"
            sm="6"
            lg="2"
          >
            <v-select
              v-model="filters.status"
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
            lg="2"
          >
            <v-select
              v-model="filters.hasDebt"
              label="Задолженность"
              clearable
              :items="[
                {
                  title: 'Есть задолженность',
                  value: true,
                },
                {
                  title: 'Без задолженности',
                  value: false,
                },
              ]"
            />
          </v-col>

          <v-col
            cols="12"
            lg="3"
          >
            <v-btn
              block
              variant="tonal"
              color="secondary"
              prepend-icon="mdi-filter-remove-outline"
              :disabled="!hasActiveFilters"
              @click="passengersStore.resetFilters"
            >
              Сбросить фильтры
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <div class="passengers-summary">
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
      v-if="loading && !filteredPassengers.length"
      text="Загрузка пассажиров..."
      full-height
    />

    <template v-else-if="filteredPassengers.length">
      <v-card
        v-if="mdAndUp"
        class="app-card"
      >
        <PassengersTable
          :passengers="filteredPassengers"
          :loading="loading"
          @view="viewPassenger"
          @edit="editPassenger"
          @delete="requestDeletePassenger"
        />
      </v-card>

      <div
        v-else
        class="passengers-mobile-list"
      >
        <PassengerCard
          v-for="passenger in filteredPassengers"
          :key="passenger.id"
          :passenger="passenger"
          @view="viewPassenger"
          @edit="editPassenger"
          @delete="requestDeletePassenger"
        />
      </div>
    </template>

    <v-card
      v-else
      class="app-card"
    >
      <AppEmptyState
        icon="mdi-account-search-outline"
        title="Пассажиры не найдены"
        description="Измените параметры поиска или создайте нового пассажира."
        :action-text="
          hasActiveFilters
            ? 'Сбросить фильтры'
            : 'Добавить пассажира'
        "
        :action-icon="
          hasActiveFilters
            ? 'mdi-filter-remove-outline'
            : 'mdi-account-plus-outline'
        "
        @action="
          hasActiveFilters
            ? passengersStore.resetFilters()
            : createPassenger()
        "
      />
    </v-card>

    <AppConfirmDialog
      v-model="deleteDialog"
      title="Удалить пассажира?"
      :message="
        passengerToDelete
          ? `Пассажир ${passengerToDelete.fullName} будет удалён.`
          : ''
      "
      confirm-text="Удалить"
      confirm-color="error"
      :loading="deleting"
      @confirm="confirmDeletePassenger"
      @cancel="passengerToDelete = null"
    />
  </div>
</template>

<style scoped>
.passengers-summary {
  min-height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.passengers-mobile-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 600px) and (max-width: 959px) {
  .passengers-mobile-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>