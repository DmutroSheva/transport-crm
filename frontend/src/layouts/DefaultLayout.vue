<script setup>
import { ref } from 'vue'

const drawer = ref(true)
</script>

<template>
  <v-layout class="default-layout">
    <v-navigation-drawer
      v-model="drawer"
      permanent
      width="264"
      class="app-sidebar"
    >
      <div class="sidebar-brand">
        <v-avatar
          color="primary"
          size="44"
        >
          <v-icon
            icon="mdi-bus"
            size="26"
          />
        </v-avatar>

        <div>
          <div class="brand-title">
            Transport CRM
          </div>

          <div class="brand-subtitle">
            Панель оператора
          </div>
        </div>
      </div>

      <v-divider />

      <v-list
        nav
        density="comfortable"
        class="pa-3"
      >
        <v-list-item
          to="/"
          exact
          prepend-icon="mdi-view-dashboard-outline"
          title="Главная"
          rounded="lg"
        />
      </v-list>

      <template #append>
        <div class="pa-3">
          <v-list-item
            prepend-icon="mdi-logout"
            title="Выйти"
            rounded="lg"
          />
        </div>
      </template>
    </v-navigation-drawer>

    <v-app-bar
      flat
      border="b"
      height="64"
      color="surface"
    >
      <v-app-bar-nav-icon
        class="d-md-none"
        @click="drawer = !drawer"
      />

      <v-app-bar-title class="font-weight-bold">
        Система пассажирских перевозок
      </v-app-bar-title>

      <v-spacer />

      <v-btn
        icon
        variant="text"
      >
        <v-badge
          content="3"
          color="error"
        >
          <v-icon icon="mdi-bell-outline" />
        </v-badge>
      </v-btn>

      <v-btn
        variant="text"
        class="ml-2"
      >
        <v-avatar
          color="primary"
          size="34"
        >
          <span class="text-white text-caption font-weight-bold">
            ОП
          </span>
        </v-avatar>

        <span class="d-none d-sm-inline ml-2">
          Оператор
        </span>

        <v-icon
          icon="mdi-chevron-down"
          size="20"
          class="ml-1"
        />
      </v-btn>
    </v-app-bar>

    <v-main class="main-content">
      <v-container
        fluid
        class="pa-4 pa-md-6"
      >
        <router-view />
      </v-container>
    </v-main>
  </v-layout>
</template>

<style scoped>
.default-layout {
  min-height: 100vh;
  background: var(--app-background);
}

.app-sidebar {
  border-right: 1px solid var(--app-border-color);
}

.sidebar-brand {
  min-height: 72px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
}

.brand-title {
  color: var(--app-text-primary);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.25;
}

.brand-subtitle {
  margin-top: 2px;
  color: var(--app-text-secondary);
  font-size: 12px;
}

.main-content {
  min-height: 100vh;
  background: var(--app-background);
}

@media (max-width: 959px) {
  .app-sidebar {
    position: fixed;
  }
}
</style>