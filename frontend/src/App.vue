<script setup>
const appName = import.meta.env.VITE_APP_NAME || 'Transport CRM'
</script>

<template>
  <v-app>
    <v-main class="app-main">
      <v-container class="fill-height">
        <v-row
          align="center"
          justify="center"
        >
          <v-col
            cols="12"
            sm="9"
            md="7"
            lg="5"
          >
            <v-card class="app-card pa-4 pa-sm-6">
              <v-card-text class="text-center">
                <v-avatar
                  color="primary"
                  size="72"
                  class="mb-5"
                >
                  <v-icon
                    icon="mdi-bus"
                    size="38"
                  />
                </v-avatar>

                <h1 class="text-h4 font-weight-bold mb-2">
                  {{ appName }}
                </h1>

                <p class="text-body-1 text-medium-emphasis mb-6">
                  Панель оператора пассажирских перевозок
                </p>

                <v-alert
                  type="success"
                  variant="tonal"
                  icon="mdi-check-circle-outline"
                  class="text-left"
                >
                  Vue, Vite, Pinia и Vuetify подключены успешно.
                </v-alert>

                <v-btn
                  color="primary"
                  prepend-icon="mdi-arrow-right"
                  class="mt-6"
                >
                  Продолжить настройку
                </v-btn>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.app-main {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top left,
      rgba(21, 101, 192, 0.12),
      transparent 34%
    ),
    var(--app-background);
}
</style>