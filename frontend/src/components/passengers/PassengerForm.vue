<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  initialData: {
    type: Object,
    default: null,
  },

  loading: {
    type: Boolean,
    default: false,
  },

  submitText: {
    type: String,
    default: 'Сохранить',
  },
})

const emit = defineEmits([
  'submit',
  'cancel',
])

const formRef = ref(null)

const defaultForm = {
  fullName: '',
  phone: '',
  email: '',
  birthDate: '',
  city: '',
  documentNumber: '',
  debt: 0,
  active: true,
  comment: '',
}

const form = reactive({
  ...defaultForm,
})

const requiredRule = (value) => {
  return Boolean(String(value ?? '').trim()) || 'Поле обязательно'
}

const emailRules = [
  (value) => {
    if (!value) {
      return true
    }

    return /.+@.+\..+/.test(value) || 'Введите корректный email'
  },
]

const phoneRules = [
  requiredRule,

  (value) => {
    const normalized = String(value ?? '').replace(/\s/g, '')

    return (
      /^\+?[0-9()-]{10,18}$/.test(normalized) ||
      'Введите корректный номер телефона'
    )
  },
]

watch(
  () => props.initialData,
  (passenger) => {
    if (!passenger) {
      Object.assign(form, defaultForm)
      return
    }

    Object.assign(form, {
      fullName: passenger.fullName ?? '',
      phone: passenger.phone ?? '',
      email: passenger.email ?? '',
      birthDate: passenger.birthDate ?? '',
      city: passenger.city ?? '',
      documentNumber: passenger.documentNumber ?? '',
      debt: passenger.debt ?? 0,
      active: passenger.active ?? true,
      comment: passenger.comment ?? '',
    })
  },
  {
    immediate: true,
  },
)

async function submitForm() {
  const validation = await formRef.value?.validate()

  if (!validation?.valid) {
    return
  }

  emit('submit', {
    fullName: form.fullName.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    birthDate: form.birthDate,
    city: form.city.trim(),
    documentNumber: form.documentNumber.trim(),
    debt: Number(form.debt ?? 0),
    active: form.active,
    comment: form.comment.trim(),
  })
}
</script>

<template>
  <v-form
    ref="formRef"
    @submit.prevent="submitForm"
  >
    <v-card class="app-card">
      <v-card-title class="pa-4 pa-md-5">
        <div class="d-flex align-center ga-3">
          <v-avatar
            color="primary"
            variant="tonal"
          >
            <v-icon icon="mdi-account-outline" />
          </v-avatar>

          <div>
            <div class="text-subtitle-1 font-weight-bold">
              Данные пассажира
            </div>

            <div class="text-caption text-medium-emphasis">
              Контакты и основная информация
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <v-row>
          <v-col
            cols="12"
            md="7"
          >
            <v-text-field
              v-model.trim="form.fullName"
              label="ФИО"
              prepend-inner-icon="mdi-account-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            md="5"
          >
            <v-text-field
              v-model.trim="form.phone"
              label="Номер телефона"
              placeholder="+380 67 000 00 00"
              prepend-inner-icon="mdi-phone-outline"
              :rules="phoneRules"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model.trim="form.email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              :rules="emailRules"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model="form.birthDate"
              label="Дата рождения"
              type="date"
              prepend-inner-icon="mdi-calendar-outline"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model.trim="form.city"
              label="Город"
              prepend-inner-icon="mdi-city-variant-outline"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model.trim="form.documentNumber"
              label="Документ"
              prepend-inner-icon="mdi-card-account-details-outline"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model.number="form.debt"
              label="Задолженность, грн"
              type="number"
              min="0"
              prepend-inner-icon="mdi-cash-alert"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-switch
              v-model="form.active"
              color="success"
              label="Пассажир активен"
              hide-details
              inset
            />
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model.trim="form.comment"
              label="Комментарий"
              rows="4"
              auto-grow
              prepend-inner-icon="mdi-comment-text-outline"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <div class="passenger-form-actions">
      <v-btn
        variant="text"
        color="secondary"
        :disabled="loading"
        @click="emit('cancel')"
      >
        Отмена
      </v-btn>

      <v-btn
        type="submit"
        color="primary"
        prepend-icon="mdi-content-save-outline"
        :loading="loading"
      >
        {{ submitText }}
      </v-btn>
    </div>
  </v-form>
</template>

<style scoped>
.passenger-form-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

@media (max-width: 599px) {
  .passenger-form-actions {
    flex-direction: column-reverse;
  }

  .passenger-form-actions :deep(.v-btn) {
    width: 100%;
  }
}
</style>