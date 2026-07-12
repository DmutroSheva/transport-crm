<script setup>
import { computed, reactive, ref, watch } from 'vue'

import BookingStatusSelect from '@/components/bookings/BookingStatusSelect.vue'

import { paymentStatuses } from '@/constants/bookingStatuses'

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
    default: 'Сохранить заявку',
  },

  showStatus: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits([
  'submit',
  'cancel',
])

const formRef = ref(null)

const defaultForm = {
  passengerFullName: '',
  passengerPhone: '',
  route: '',
  departureDate: '',
  departureTime: '',
  pickupLocation: '',
  dropoffLocation: '',
  passengerCount: 1,
  seats: [],
  totalPrice: null,
  status: 'new',
  paymentStatus: 'unpaid',
  operator: 'Дмитрий Шевченко',
  comment: '',
}

const form = reactive({
  ...defaultForm,
})

const routeOptions = [
  'Харьков — Киев',
  'Харьков — Полтава',
  'Харьков — Днепр',
  'Харьков — Сумы',
  'Харьков — Одесса',
  'Харьков — Запорожье',
]

const seatOptions = Array.from(
  {
    length: 21,
  },
  (_, index) => index + 1,
)

const requiredRule = (value) => {
  return Boolean(String(value ?? '').trim()) || 'Поле обязательно'
}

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

const positiveNumberRules = [
  (value) => value !== null && value !== '' || 'Поле обязательно',
  (value) => Number(value) > 0 || 'Значение должно быть больше нуля',
]

const seatRules = [
  (value) => {
    return Array.isArray(value) && value.length > 0
      ? true
      : 'Выберите хотя бы одно место'
  },
]

const passengerCountRules = [
  ...positiveNumberRules,

  (value) => {
    return Number(value) <= 50 || 'Слишком большое количество пассажиров'
  },
]

const selectedSeatsText = computed(() => {
  if (!form.seats.length) {
    return 'Места не выбраны'
  }

  return form.seats
    .slice()
    .sort((a, b) => a - b)
    .join(', ')
})

watch(
  () => props.initialData,
  (booking) => {
    if (!booking) {
      Object.assign(form, {
        ...defaultForm,
        seats: [],
      })

      return
    }

    Object.assign(form, {
      passengerFullName: booking.passenger?.fullName ?? '',
      passengerPhone: booking.passenger?.phone ?? '',
      route: booking.route ?? '',
      departureDate: booking.departureDate ?? '',
      departureTime: booking.departureTime ?? '',
      pickupLocation: booking.pickupLocation ?? '',
      dropoffLocation: booking.dropoffLocation ?? '',
      passengerCount: booking.passengerCount ?? 1,
      seats: [...(booking.seats ?? [])],
      totalPrice: booking.totalPrice ?? null,
      status: booking.status ?? 'new',
      paymentStatus: booking.paymentStatus ?? 'unpaid',
      operator: booking.operator ?? 'Дмитрий Шевченко',
      comment: booking.comment ?? '',
    })
  },
  {
    immediate: true,
  },
)

watch(
  () => form.seats,
  (seats) => {
    if (Array.isArray(seats) && seats.length > 0) {
      form.passengerCount = seats.length
    }
  },
  {
    deep: true,
  },
)

async function submitForm() {
  const validation = await formRef.value?.validate()

  if (!validation?.valid) {
    return
  }

  emit('submit', {
    passenger: {
      fullName: form.passengerFullName.trim(),
      phone: form.passengerPhone.trim(),
    },

    route: form.route,
    departureDate: form.departureDate,
    departureTime: form.departureTime,
    pickupLocation: form.pickupLocation.trim(),
    dropoffLocation: form.dropoffLocation.trim(),
    passengerCount: Number(form.passengerCount),
    seats: [...form.seats].sort((a, b) => a - b),
    totalPrice: Number(form.totalPrice),
    status: form.status,
    paymentStatus: form.paymentStatus,
    operator: form.operator,
    comment: form.comment.trim(),
  })
}

function cancelForm() {
  emit('cancel')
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
              Основная контактная информация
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
              v-model.trim="form.passengerFullName"
              label="ФИО пассажира"
              prepend-inner-icon="mdi-account-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            md="5"
          >
            <v-text-field
              v-model.trim="form.passengerPhone"
              label="Номер телефона"
              placeholder="+380 67 000 00 00"
              prepend-inner-icon="mdi-phone-outline"
              type="tel"
              :rules="phoneRules"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card class="app-card mt-5">
      <v-card-title class="pa-4 pa-md-5">
        <div class="d-flex align-center ga-3">
          <v-avatar
            color="info"
            variant="tonal"
          >
            <v-icon icon="mdi-map-marker-path" />
          </v-avatar>

          <div>
            <div class="text-subtitle-1 font-weight-bold">
              Маршрут поездки
            </div>

            <div class="text-caption text-medium-emphasis">
              Направление, дата и места посадки
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <v-row>
          <v-col cols="12">
            <v-autocomplete
              v-model="form.route"
              :items="routeOptions"
              label="Маршрут"
              prepend-inner-icon="mdi-map-marker-path"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            sm="6"
          >
            <v-text-field
              v-model="form.departureDate"
              label="Дата отправления"
              type="date"
              prepend-inner-icon="mdi-calendar-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            sm="6"
          >
            <v-text-field
              v-model="form.departureTime"
              label="Время отправления"
              type="time"
              prepend-inner-icon="mdi-clock-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model.trim="form.pickupLocation"
              label="Место посадки"
              prepend-inner-icon="mdi-map-marker-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            md="6"
          >
            <v-text-field
              v-model.trim="form.dropoffLocation"
              label="Место высадки"
              prepend-inner-icon="mdi-map-marker-check-outline"
              :rules="[requiredRule]"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card class="app-card mt-5">
      <v-card-title class="pa-4 pa-md-5">
        <div class="d-flex align-center ga-3">
          <v-avatar
            color="warning"
            variant="tonal"
          >
            <v-icon icon="mdi-seat-passenger" />
          </v-avatar>

          <div>
            <div class="text-subtitle-1 font-weight-bold">
              Места и стоимость
            </div>

            <div class="text-caption text-medium-emphasis">
              Количество пассажиров, места и сумма
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <v-row>
          <v-col
            cols="12"
            md="6"
          >
            <v-select
              v-model="form.seats"
              :items="seatOptions"
              label="Места"
              multiple
              chips
              closable-chips
              prepend-inner-icon="mdi-seat-passenger"
              :rules="seatRules"
            />

            <div class="text-caption text-medium-emphasis mt-1">
              Выбрано: {{ selectedSeatsText }}
            </div>
          </v-col>

          <v-col
            cols="12"
            sm="6"
            md="3"
          >
            <v-text-field
              v-model.number="form.passengerCount"
              label="Количество пассажиров"
              type="number"
              min="1"
              prepend-inner-icon="mdi-account-multiple-outline"
              :rules="passengerCountRules"
            />
          </v-col>

          <v-col
            cols="12"
            sm="6"
            md="3"
          >
            <v-text-field
              v-model.number="form.totalPrice"
              label="Стоимость, грн"
              type="number"
              min="1"
              step="1"
              prepend-inner-icon="mdi-cash"
              :rules="positiveNumberRules"
            />
          </v-col>

          <v-col
            v-if="showStatus"
            cols="12"
            md="6"
          >
            <BookingStatusSelect
              v-model="form.status"
              required
            />
          </v-col>

          <v-col
            cols="12"
            :md="showStatus ? 6 : 12"
          >
            <v-select
              v-model="form.paymentStatus"
              :items="paymentStatuses"
              item-title="title"
              item-value="value"
              label="Статус оплаты"
              prepend-inner-icon="mdi-credit-card-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model.trim="form.comment"
              label="Комментарий оператора"
              rows="4"
              auto-grow
              prepend-inner-icon="mdi-comment-text-outline"
              placeholder="Дополнительная информация о пассажире или поездке"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <div class="booking-form-actions">
      <v-btn
        variant="text"
        color="secondary"
        :disabled="loading"
        @click="cancelForm"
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
.booking-form-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

@media (max-width: 599px) {
  .booking-form-actions {
    flex-direction: column-reverse;
  }

  .booking-form-actions :deep(.v-btn) {
    width: 100%;
  }
}
</style>