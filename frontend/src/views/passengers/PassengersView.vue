<template>
  <div class="page">
    <header class="page-header">
      <div>
        <h1 class="page-title">
          Пассажиры
        </h1>

        <p class="page-description">
          Карточки пассажиров и история поездок
        </p>
      </div>

      <v-btn
        color="primary"
        prepend-icon="mdi-account-plus-outline"
        class="mobile-full-width"
      >
        Добавить пассажира
      </v-btn>
    </header>

    <v-card class="app-card">
      <v-card-text class="pa-8 text-center">
        <v-icon
          icon="mdi-account-group-outline"
          size="64"
          color="primary"
          class="mb-4"
        />

        <h2 class="text-h6 font-weight-bold">
          Раздел пассажиров
        </h2>
      </v-card-text>
    </v-card>
  </div>
</template>