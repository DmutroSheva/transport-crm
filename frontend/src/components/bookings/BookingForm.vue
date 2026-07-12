<script setup>
import {
  computed,
  onMounted,
  reactive,
  ref,
  watch,
} from 'vue'
import { storeToRefs } from 'pinia'
import { useRoutesStore } from '@/stores/routes'

import BookingStatusSelect from '@/components/bookings/BookingStatusSelect.vue'

import { paymentStatuses } from '@/constants/bookingStatuses'
import { usePassengersStore } from '@/stores/passengers'

const props = defineProps({
  initialData: {
    type: Object,
    default: null,
  },

  initialPassengerId: {
    type: [Number, String],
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
  'create-passenger',
])

const passengersStore = usePassengersStore()
const routesStore = useRoutesStore()

const {
  activePassengers,
  loading: passengersLoading,
} = storeToRefs(passengersStore)

const formRef = ref(null)
const passengerMode = ref('existing')

const defaultForm = {
  passengerId: null,
  passengerFullName: '',
  passengerPhone: '',
  routeId: null,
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


const seatOptions = Array.from(
  {
    length: 21,
  },
  (_, index) => index + 1,
)

const passengerModeOptions = [
  {
    title: 'Выбрать существующего',
    value: 'existing',
    icon: 'mdi-account-search-outline',
  },
  {
    title: 'Ввести нового',
    value: 'new',
    icon: 'mdi-account-plus-outline',
  },
]

const passengerOptions = computed(() => {
  return activePassengers.value.map((passenger) => ({
    id: passenger.id,
    title: passenger.fullName,
    subtitle: passenger.phone,
    fullName: passenger.fullName,
    phone: passenger.phone,
    email: passenger.email,
    city: passenger.city,
  }))
})

const selectedPassenger = computed(() => {
  if (!form.passengerId) {
    return null
  }

  return passengersStore.getPassengerById(form.passengerId)
})

const selectedSeatsText = computed(() => {
  if (!form.seats.length) {
    return 'Места не выбраны'
  }

  return form.seats
    .slice()
    .sort((a, b) => a - b)
    .join(', ')
})

const requiredRule = (value) => {
  return Boolean(String(value ?? '').trim()) || 'Поле обязательно'
}
const {
  routeOptions,
  loading: routesLoading,
} = storeToRefs(routesStore)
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
  (value) =>
    (value !== null && value !== '') ||
    'Поле обязательно',

  (value) =>
    Number(value) > 0 ||
    'Значение должно быть больше нуля',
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

  (value) =>
    Number(value) <= 50 ||
    'Слишком большое количество пассажиров',
]

onMounted(async () => {
  await Promise.all([
  passengersStore.fetchPassengers(),
  routesStore.fetchRoutes(),
])

  if (props.initialPassengerId) {
    selectPassengerById(props.initialPassengerId)
  }
})

watch(
  () => props.initialData,
  (booking) => {
    if (!booking) {
      return
    }

    passengerMode.value = booking.passenger?.id
      ? 'existing'
      : 'new'

    Object.assign(form, {
      passengerId: booking.passenger?.id ?? null,
      passengerFullName:
        booking.passenger?.fullName ?? '',
      passengerPhone:
        booking.passenger?.phone ?? '',
        routeId: booking.routeId ?? null,
      route: booking.route ?? '',
      departureDate: booking.departureDate ?? '',
      departureTime: booking.departureTime ?? '',
      pickupLocation: booking.pickupLocation ?? '',
      dropoffLocation: booking.dropoffLocation ?? '',
      passengerCount: booking.passengerCount ?? 1,
      seats: [...(booking.seats ?? [])],
      totalPrice: booking.totalPrice ?? null,
      status: booking.status ?? 'new',
      paymentStatus:
        booking.paymentStatus ?? 'unpaid',
      operator:
        booking.operator ?? 'Дмитрий Шевченко',
      comment: booking.comment ?? '',
    })
  },
  {
    immediate: true,
  },
)
watch(
  () => form.routeId,
  (routeId) => {
    if (!routeId) {
      form.route = ''
      return
    }

    const selectedRoute =
      routesStore.getRouteById(routeId)

    if (!selectedRoute) {
      return
    }

    form.route =
      `${selectedRoute.departureCity} — ${selectedRoute.arrivalCity}`

    if (!form.totalPrice) {
      form.totalPrice = selectedRoute.basePrice
    }

    if (!form.pickupLocation) {
      form.pickupLocation =
        selectedRoute.departureCity
    }

    if (!form.dropoffLocation) {
      form.dropoffLocation =
        selectedRoute.arrivalCity
    }
  },
)

watch(
  () => props.initialPassengerId,
  (passengerId) => {
    if (passengerId) {
      selectPassengerById(passengerId)
    }
  },
)

watch(
  () => form.passengerId,
  (passengerId) => {
    if (!passengerId) {
      return
    }

    const passenger =
      passengersStore.getPassengerById(passengerId)

    if (!passenger) {
      return
    }

    form.passengerFullName = passenger.fullName
    form.passengerPhone = passenger.phone
  },
)

watch(
  passengerMode,
  (mode) => {
    if (mode === 'new') {
      form.passengerId = null
      form.passengerFullName = ''
      form.passengerPhone = ''
    }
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

function selectPassengerById(passengerId) {
  const passenger =
    passengersStore.getPassengerById(passengerId)

  if (!passenger) {
    return
  }

  passengerMode.value = 'existing'
  form.passengerId = passenger.id
  form.passengerFullName = passenger.fullName
  form.passengerPhone = passenger.phone
}

function clearSelectedPassenger() {
  form.passengerId = null
  form.passengerFullName = ''
  form.passengerPhone = ''
}

async function submitForm() {
  const validation = await formRef.value?.validate()

  if (!validation?.valid) {
    return
  }

  emit('submit', {
    passenger: {
      id:
        passengerMode.value === 'existing'
          ? form.passengerId
          : null,

      fullName: form.passengerFullName.trim(),
      phone: form.passengerPhone.trim(),
    },
routeId: form.routeId,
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
              Выберите существующего пассажира или введите нового
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <v-row>
          <v-col cols="12">
            <v-btn-toggle
              v-model="passengerMode"
              color="primary"
              mandatory
              divided
              class="passenger-mode-toggle"
            >
              <v-btn
                v-for="mode in passengerModeOptions"
                :key="mode.value"
                :value="mode.value"
                :prepend-icon="mode.icon"
              >
                {{ mode.title }}
              </v-btn>
            </v-btn-toggle>
          </v-col>

          <template v-if="passengerMode === 'existing'">
            <v-col cols="12">
              <v-autocomplete
  v-model="form.routeId"
  :items="routeOptions"
  item-title="title"
  item-value="id"
  label="Маршрут"
  prepend-inner-icon="mdi-map-marker-path"
  :loading="routesLoading"
  :rules="[requiredRule]"
  clearable
  no-data-text="Активные маршруты не найдены"
>
  <template #item="{ props: itemProps, item }">
    <v-list-item
      v-bind="itemProps"
      :title="item.raw.title"
      :subtitle="item.raw.subtitle"
    >
      <template #prepend>
        <v-avatar
          color="info"
          variant="tonal"
          size="38"
        >
          <v-icon
            icon="mdi-map-marker-path"
            size="20"
          />
        </v-avatar>
      </template>
    </v-list-item>
  </template>

  <template #selection="{ item }">
    <div class="selected-route">
      <strong>{{ item.raw.title }}</strong>

      <span>{{ item.raw.subtitle }}</span>
    </div>
  </template>
</v-autocomplete>
            </v-col>

            <v-col
              v-if="selectedPassenger"
              cols="12"
            >
              <v-alert
                type="info"
                variant="tonal"
                icon="mdi-account-check-outline"
              >
                <div class="font-weight-bold">
                  {{ selectedPassenger.fullName }}
                </div>

                <div class="text-body-2 mt-1">
                  {{ selectedPassenger.phone }}
                  <template v-if="selectedPassenger.city">
                    · {{ selectedPassenger.city }}
                  </template>
                </div>
              </v-alert>
            </v-col>

            <v-col cols="12">
              <v-btn
                variant="text"
                color="primary"
                prepend-icon="mdi-account-plus-outline"
                @click="emit('create-passenger')"
              >
                Создать новую карточку пассажира
              </v-btn>
            </v-col>
          </template>

          <template v-else>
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
          </template>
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
.passenger-mode-toggle {
  width: 100%;
}

.passenger-mode-toggle :deep(.v-btn) {
  flex: 1;
}

.selected-passenger {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.selected-passenger span {
  color: var(--app-text-secondary);
  font-size: 12px;
}
.selected-route {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.selected-route span {
  color: var(--app-text-secondary);
  font-size: 12px;
}
.booking-form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

@media (max-width: 599px) {
  .passenger-mode-toggle {
    display: flex;
    flex-direction: column;
    height: auto;
  }

  .passenger-mode-toggle :deep(.v-btn) {
    width: 100%;
  }

  .booking-form-actions {
    flex-direction: column-reverse;
  }

  .booking-form-actions :deep(.v-btn) {
    width: 100%;
  }
}
</style>