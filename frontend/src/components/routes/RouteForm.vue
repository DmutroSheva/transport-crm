<script setup>
import { computed, reactive, ref, watch } from 'vue'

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
    default: 'Сохранить маршрут',
  },
})

const emit = defineEmits([
  'submit',
  'cancel',
])

const formRef = ref(null)

const defaultForm = {
  code: '',
  departureCity: '',
  arrivalCity: '',
  stops: [],
  distance: null,
  durationHours: null,
  durationMinutes: 0,
  basePrice: null,
  active: true,
  description: '',
}

const form = reactive({
  ...defaultForm,
  stops: [],
})

const newStop = ref('')

const requiredRule = (value) => {
  return Boolean(String(value ?? '').trim()) ||
    'Поле обязательно'
}

const positiveNumberRules = [
  (value) =>
    value !== null && value !== '' ||
    'Поле обязательно',

  (value) =>
    Number(value) > 0 ||
    'Значение должно быть больше нуля',
]

const minuteRules = [
  (value) =>
    Number(value) >= 0 ||
    'Минимальное значение — 0',

  (value) =>
    Number(value) <= 59 ||
    'Максимальное значение — 59',
]

const routeTitle = computed(() => {
  if (!form.departureCity || !form.arrivalCity) {
    return 'Маршрут ещё не сформирован'
  }

  return `${form.departureCity} — ${form.arrivalCity}`
})

const durationText = computed(() => {
  const hours = Number(form.durationHours || 0)
  const minutes = Number(form.durationMinutes || 0)

  if (!hours && !minutes) {
    return 'Продолжительность не указана'
  }

  if (!minutes) {
    return `${hours} ч`
  }

  return `${hours} ч ${minutes} мин`
})

watch(
  () => props.initialData,
  (route) => {
    if (!route) {
      Object.assign(form, {
        ...defaultForm,
        stops: [],
      })

      return
    }

    Object.assign(form, {
      code: route.code ?? '',
      departureCity: route.departureCity ?? '',
      arrivalCity: route.arrivalCity ?? '',
      stops: [...(route.stops ?? [])],
      distance: route.distance ?? null,
      durationHours: Math.floor(
        Number(route.durationMinutes ?? 0) / 60,
      ),
      durationMinutes:
        Number(route.durationMinutes ?? 0) % 60,
      basePrice: route.basePrice ?? null,
      active: route.active ?? true,
      description: route.description ?? '',
    })
  },
  {
    immediate: true,
  },
)

function addStop() {
  const stop = newStop.value.trim()

  if (!stop) {
    return
  }

  const exists = form.stops.some(
    (item) =>
      item.toLowerCase() === stop.toLowerCase(),
  )

  if (!exists) {
    form.stops.push(stop)
  }

  newStop.value = ''
}

function removeStop(index) {
  form.stops.splice(index, 1)
}

function moveStop(index, direction) {
  const newIndex = index + direction

  if (
    newIndex < 0 ||
    newIndex >= form.stops.length
  ) {
    return
  }

  const [stop] = form.stops.splice(index, 1)
  form.stops.splice(newIndex, 0, stop)
}

async function submitForm() {
  const validation = await formRef.value?.validate()

  if (!validation?.valid) {
    return
  }

  const durationMinutes =
    Number(form.durationHours) * 60 +
    Number(form.durationMinutes)

  if (durationMinutes <= 0) {
    return
  }

  emit('submit', {
    code: form.code.trim().toUpperCase(),
    departureCity: form.departureCity.trim(),
    arrivalCity: form.arrivalCity.trim(),
    stops: [...form.stops],
    distance: Number(form.distance),
    durationMinutes,
    basePrice: Number(form.basePrice),
    active: form.active,
    description: form.description.trim(),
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
            <v-icon icon="mdi-map-marker-path" />
          </v-avatar>

          <div>
            <div class="text-subtitle-1 font-weight-bold">
              Основные данные
            </div>

            <div class="text-caption text-medium-emphasis">
              Города отправления и назначения
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <v-alert
          type="info"
          variant="tonal"
          icon="mdi-routes"
          class="mb-5"
        >
          <strong>{{ routeTitle }}</strong>
        </v-alert>

        <v-row>
          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model.trim="form.code"
              label="Код маршрута"
              placeholder="KH-KYI"
              prepend-inner-icon="mdi-identifier"
              hint="Можно оставить пустым для автоматического создания"
              persistent-hint
            />
          </v-col>

          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model.trim="form.departureCity"
              label="Город отправления"
              prepend-inner-icon="mdi-map-marker-outline"
              :rules="[requiredRule]"
            />
          </v-col>

          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model.trim="form.arrivalCity"
              label="Город назначения"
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
            color="info"
            variant="tonal"
          >
            <v-icon icon="mdi-map-marker-multiple-outline" />
          </v-avatar>

          <div>
            <div class="text-subtitle-1 font-weight-bold">
              Промежуточные остановки
            </div>

            <div class="text-caption text-medium-emphasis">
              Добавьте остановки в порядке движения
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <div class="stop-input">
          <v-text-field
            v-model.trim="newStop"
            label="Название остановки"
            prepend-inner-icon="mdi-map-marker-plus-outline"
            @keyup.enter.prevent="addStop"
          />

          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
            @click="addStop"
          >
            Добавить
          </v-btn>
        </div>

        <v-list
          v-if="form.stops.length"
          border
          rounded="lg"
          class="mt-4"
        >
          <v-list-item
            v-for="(stop, index) in form.stops"
            :key="`${stop}-${index}`"
            :title="stop"
            :subtitle="`Остановка ${index + 1}`"
            prepend-icon="mdi-map-marker-outline"
          >
            <template #append>
              <v-btn
                icon="mdi-arrow-up"
                variant="text"
                size="small"
                :disabled="index === 0"
                @click="moveStop(index, -1)"
              />

              <v-btn
                icon="mdi-arrow-down"
                variant="text"
                size="small"
                :disabled="index === form.stops.length - 1"
                @click="moveStop(index, 1)"
              />

              <v-btn
                icon="mdi-delete-outline"
                variant="text"
                color="error"
                size="small"
                @click="removeStop(index)"
              />
            </template>
          </v-list-item>
        </v-list>

        <v-alert
          v-else
          type="info"
          variant="tonal"
          class="mt-4"
        >
          Маршрут пока не содержит промежуточных остановок.
        </v-alert>
      </v-card-text>
    </v-card>

    <v-card class="app-card mt-5">
      <v-card-title class="pa-4 pa-md-5">
        <div class="d-flex align-center ga-3">
          <v-avatar
            color="warning"
            variant="tonal"
          >
            <v-icon icon="mdi-ruler-square" />
          </v-avatar>

          <div>
            <div class="text-subtitle-1 font-weight-bold">
              Расстояние и стоимость
            </div>

            <div class="text-caption text-medium-emphasis">
              Основные параметры маршрута
            </div>
          </div>
        </div>
      </v-card-title>

      <v-divider />

      <v-card-text class="pa-4 pa-md-5">
        <v-row>
          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model.number="form.distance"
              label="Расстояние, км"
              type="number"
              min="1"
              prepend-inner-icon="mdi-map-marker-distance"
              :rules="positiveNumberRules"
            />
          </v-col>

          <v-col
            cols="6"
            md="2"
          >
            <v-text-field
              v-model.number="form.durationHours"
              label="Часы"
              type="number"
              min="0"
              prepend-inner-icon="mdi-clock-outline"
              :rules="[
                (value) =>
                  Number(value) >= 0 ||
                  'Минимум 0',
              ]"
            />
          </v-col>

          <v-col
            cols="6"
            md="2"
          >
            <v-text-field
              v-model.number="form.durationMinutes"
              label="Минуты"
              type="number"
              min="0"
              max="59"
              :rules="minuteRules"
            />
          </v-col>

          <v-col
            cols="12"
            md="4"
          >
            <v-text-field
              v-model.number="form.basePrice"
              label="Базовая стоимость, грн"
              type="number"
              min="1"
              prepend-inner-icon="mdi-cash"
              :rules="positiveNumberRules"
            />
          </v-col>

          <v-col cols="12">
            <v-alert
              type="info"
              variant="tonal"
              icon="mdi-clock-check-outline"
            >
              Продолжительность:
              <strong>{{ durationText }}</strong>
            </v-alert>
          </v-col>

          <v-col cols="12">
            <v-switch
              v-model="form.active"
              color="success"
              label="Маршрут активен и доступен для создания рейсов"
              hide-details
              inset
            />
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model.trim="form.description"
              label="Описание маршрута"
              rows="4"
              auto-grow
              prepend-inner-icon="mdi-text-box-outline"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <div class="route-form-actions">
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
.stop-input {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: start;
  gap: 12px;
}

.route-form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

@media (max-width: 599px) {
  .stop-input {
    grid-template-columns: 1fr;
  }

  .stop-input :deep(.v-btn) {
    width: 100%;
  }

  .route-form-actions {
    flex-direction: column-reverse;
  }

  .route-form-actions :deep(.v-btn) {
    width: 100%;
  }
}
</style>