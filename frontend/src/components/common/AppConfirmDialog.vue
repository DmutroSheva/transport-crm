<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: 'Подтвердите действие',
  },

  message: {
    type: String,
    default: 'Вы уверены, что хотите продолжить?',
  },

  confirmText: {
    type: String,
    default: 'Подтвердить',
  },

  cancelText: {
    type: String,
    default: 'Отмена',
  },

  confirmColor: {
    type: String,
    default: 'error',
  },

  icon: {
    type: String,
    default: 'mdi-alert-circle-outline',
  },

  loading: {
    type: Boolean,
    default: false,
  },

  persistent: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'confirm',
  'cancel',
])

const dialogModel = computed({
  get() {
    return props.modelValue
  },

  set(value) {
    emit('update:modelValue', value)
  },
})

function cancel() {
  if (props.loading) {
    return
  }

  dialogModel.value = false
  emit('cancel')
}

function confirm() {
  emit('confirm')
}
</script>

<template>
  <v-dialog
    v-model="dialogModel"
    max-width="480"
    :persistent="persistent && loading"
  >
    <v-card class="app-card">
      <v-card-text class="pa-5 pa-sm-6">
        <div class="confirm-dialog__header">
          <v-avatar
            :color="confirmColor"
            variant="tonal"
            size="52"
          >
            <v-icon
              :icon="icon"
              size="28"
            />
          </v-avatar>

          <div>
            <h2 class="text-h6 font-weight-bold">
              {{ title }}
            </h2>

            <p class="confirm-dialog__message">
              {{ message }}
            </p>
          </div>
        </div>
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-4">
        <v-spacer />

        <v-btn
          variant="text"
          :disabled="loading"
          @click="cancel"
        >
          {{ cancelText }}
        </v-btn>

        <v-btn
          :color="confirmColor"
          :loading="loading"
          @click="confirm"
        >
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.confirm-dialog__header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.confirm-dialog__message {
  margin: 8px 0 0;
  color: var(--app-text-secondary);
  font-size: 14px;
  line-height: 1.6;
}
</style>