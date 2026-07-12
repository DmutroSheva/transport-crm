<script setup>
const statistics = [
  {
    title: 'Заявки сегодня',
    value: 28,
    icon: 'mdi-clipboard-text-outline',
    color: 'primary',
  },
  {
    title: 'Активные рейсы',
    value: 7,
    icon: 'mdi-bus-clock',
    color: 'info',
  },
  {
    title: 'Ожидают оплаты',
    value: 12,
    icon: 'mdi-credit-card-clock-outline',
    color: 'warning',
  },
  {
    title: 'Выполнено',
    value: 19,
    icon: 'mdi-check-circle-outline',
    color: 'success',
  },
]

const trips = [
  {
    id: 1,
    departureTime: '08:30',
    route: 'Харьков — Полтава',
    vehicle: 'Mercedes Sprinter',
    driver: 'Иван Петренко',
    seats: '14 / 18',
    status: 'Посадка',
    statusColor: 'warning',
  },
  {
    id: 2,
    departureTime: '10:00',
    route: 'Харьков — Киев',
    vehicle: 'Volkswagen Crafter',
    driver: 'Александр Коваленко',
    seats: '20 / 21',
    status: 'Готов',
    statusColor: 'success',
  },
  {
    id: 3,
    departureTime: '12:15',
    route: 'Харьков — Днепр',
    vehicle: 'Renault Master',
    driver: 'Сергей Бондаренко',
    seats: '8 / 16',
    status: 'Ожидает',
    statusColor: 'info',
  },
]
</script>

<template>
  <div class="page">
    <header class="page-header">
      <div>
        <h1 class="page-title">
          Панель оператора
        </h1>

        <p class="page-description">
          Контроль заявок, рейсов и пассажиров
        </p>
      </div>

      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        class="mobile-full-width"
        :to="{ name: 'booking-create' }"
      >
        Новая заявка
      </v-btn>
    </header>

    <v-row>
      <v-col
        v-for="item in statistics"
        :key="item.title"
        cols="6"
        md="3"
      >
        <v-card class="app-card fill-height">
          <v-card-text class="pa-4 pa-md-5">
            <div class="d-flex justify-space-between align-start">
              <div>
                <div class="text-caption text-medium-emphasis">
                  {{ item.title }}
                </div>

                <div class="text-h4 font-weight-bold mt-2">
                  {{ item.value }}
                </div>
              </div>

              <v-avatar
                :color="item.color"
                variant="tonal"
              >
                <v-icon :icon="item.icon" />
              </v-avatar>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="app-card content-section">
      <v-card-title class="d-flex align-center pa-4 pa-md-5">
        <span class="font-weight-bold">
          Ближайшие рейсы
        </span>

        <v-spacer />

        <v-btn
          variant="text"
          color="primary"
        >
          Все рейсы
        </v-btn>
      </v-card-title>

      <v-divider />

      <div class="d-none d-md-block">
        <v-table>
          <thead>
            <tr>
              <th>Время</th>
              <th>Маршрут</th>
              <th>Транспорт</th>
              <th>Водитель</th>
              <th>Места</th>
              <th>Статус</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="trip in trips"
              :key="trip.id"
            >
              <td class="font-weight-bold">
                {{ trip.departureTime }}
              </td>

              <td class="font-weight-medium">
                {{ trip.route }}
              </td>

              <td>{{ trip.vehicle }}</td>
              <td>{{ trip.driver }}</td>
              <td>{{ trip.seats }}</td>

              <td>
                <v-chip
                  :color="trip.statusColor"
                  variant="tonal"
                  size="small"
                >
                  {{ trip.status }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </v-table>
      </div>

      <div class="d-md-none pa-3">
        <v-card
          v-for="trip in trips"
          :key="trip.id"
          variant="outlined"
          class="mb-3"
        >
          <v-card-text>
            <div class="d-flex justify-space-between align-start">
              <div>
                <div class="text-h6 font-weight-bold">
                  {{ trip.departureTime }}
                </div>

                <div class="font-weight-medium mt-1">
                  {{ trip.route }}
                </div>
              </div>

              <v-chip
                :color="trip.statusColor"
                variant="tonal"
                size="small"
              >
                {{ trip.status }}
              </v-chip>
            </div>

            <v-divider class="my-3" />

            <div class="text-body-2">
              <div class="mb-2">
                <v-icon
                  icon="mdi-bus"
                  size="18"
                  class="mr-2"
                />

                {{ trip.vehicle }}
              </div>

              <div class="mb-2">
                <v-icon
                  icon="mdi-account-outline"
                  size="18"
                  class="mr-2"
                />

                {{ trip.driver }}
              </div>

              <div>
                <v-icon
                  icon="mdi-seat-passenger"
                  size="18"
                  class="mr-2"
                />

                {{ trip.seats }} мест
              </div>
            </div>
          </v-card-text>
        </v-card>
      </div>
    </v-card>
  </div>
</template>