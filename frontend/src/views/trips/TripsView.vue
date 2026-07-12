<template>
  <div class="page">
    <header class="page-header">
      <div>
        <h1 class="page-title">
          Рейсы
        </h1>

        <p class="page-description">
          Управление расписанием и отправлениями
        </p>
      </div>

      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        class="mobile-full-width"
      >
        Создать рейс
      </v-btn>
    </header>

    <v-card class="app-card">
      <v-card-text class="pa-8 text-center">
        <v-icon
          icon="mdi-bus-clock"
          size="64"
          color="primary"
          class="mb-4"
        />

        <h2 class="text-h6 font-weight-bold">
          Раздел рейсов
        </h2>

        <p class="text-body-2 text-medium-emphasis mt-2">
          Здесь будет расписание рейсов.
        </p>
      </v-card-text>
    </v-card>
  </div>
</template>