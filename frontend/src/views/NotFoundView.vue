<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <v-main class="not-found-page">
    <v-container class="fill-height">
      <v-row
        align="center"
        justify="center"
      >
        <v-col
          cols="12"
          sm="8"
          md="6"
          lg="4"
        >
          <div class="text-center">
            <div class="error-code">
              404
            </div>

            <h1 class="text-h4 font-weight-bold mt-2">
              Страница не найдена
            </h1>

            <p class="text-body-1 text-medium-emphasis mt-3">
              Возможно, адрес был введён неправильно или страница была удалена.
            </p>

            <v-btn
              color="primary"
              prepend-icon="mdi-home-outline"
              class="mt-6"
              @click="router.push('/')"
            >
              На главную
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<style scoped>
.not-found-page {
  min-height: 100vh;
  background: var(--app-background);
}

.error-code {
  color: rgb(var(--v-theme-primary));
  font-size: clamp(72px, 14vw, 140px);
  font-weight: 800;
  line-height: 1;
}
</style>