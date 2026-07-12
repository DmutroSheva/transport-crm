<script setup>
import { ref } from 'vue'

import AppConfirmDialog from '@/components/common/AppConfirmDialog.vue'
import AppEmptyState from '@/components/common/AppEmptyState.vue'
import AppPageHeader from '@/components/common/AppPageHeader.vue'
import AppSearchField from '@/components/common/AppSearchField.vue'
import StatusChip from '@/components/common/StatusChip.vue'

const search = ref('')
const confirmDialog = ref(false)
const deleting = ref(false)

function createBooking() {
  console.log('Создать заявку')
}

function searchBookings(value) {
  console.log('Поиск:', value)
}

async function confirmDelete() {
  deleting.value = true

  try {
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    confirmDialog.value = false
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="page">
    <AppPageHeader
      title="Заявки"
      description="Управление заявками пассажиров"
      action-text="Новая заявка"
      @action="createBooking"
    />

    <v-card class="app-card mb-6">
      <v-card-text>
        <v-row align="center">
          <v-col
            cols="12"
            md="6"
          >
            <AppSearchField
              v-model="search"
              placeholder="Имя, телефон или номер заявки"
              @search="searchBookings"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <div class="d-flex flex-wrap ga-2">
              <StatusChip status="new" />
              <StatusChip status="confirmed" />
              <StatusChip status="in_progress" />
              <StatusChip status="completed" />
              <StatusChip status="cancelled" />
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card class="app-card">
      <AppEmptyState
        icon="mdi-clipboard-text-outline"
        title="Заявки не найдены"
        description="Попробуйте изменить параметры поиска или создайте новую заявку."
        action-text="Создать заявку"
        @action="createBooking"
      />

      <v-card-actions class="justify-center pb-6">
        <v-btn
          color="error"
          variant="tonal"
          prepend-icon="mdi-delete-outline"
          @click="confirmDialog = true"
        >
          Проверить диалог
        </v-btn>
      </v-card-actions>
    </v-card>

    <AppConfirmDialog
      v-model="confirmDialog"
      title="Удалить тестовую заявку?"
      message="Это демонстрация работы общего диалога подтверждения."
      confirm-text="Удалить"
      :loading="deleting"
      @confirm="confirmDelete"
    />
  </div>
</template>