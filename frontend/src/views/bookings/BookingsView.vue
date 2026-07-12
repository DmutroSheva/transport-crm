<template>
  <div class="page">
    <header class="page-header">
      <div>
        <h1 class="page-title">
          Заявки
        </h1>

        <p class="page-description">
          Управление заявками пассажиров
        </p>
      </div>

      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        class="mobile-full-width"
      >
        Новая заявка
      </v-btn>
    </header>

    <v-card class="app-card">
      <v-card-text class="pa-8 text-center">
        <v-icon
          icon="mdi-clipboard-text-outline"
          size="64"
          color="primary"
          class="mb-4"
        />

        <h2 class="text-h6 font-weight-bold">
          Раздел заявок
        </h2>

        <p class="text-body-2 text-medium-emphasis mt-2">
          Здесь будет таблица и карточки заявок.
        </p>
      </v-card-text>
    </v-card>
  </div>
</template>