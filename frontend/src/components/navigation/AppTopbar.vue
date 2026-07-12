<script setup>
import UserMenu from '@/components/navigation/UserMenu.vue'

defineProps({
  showMenuButton: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: 'Система пассажирских перевозок',
  },

  notificationsCount: {
    type: Number,
    default: 0,
  },

  userName: {
    type: String,
    default: 'Оператор',
  },

  userRole: {
    type: String,
    default: 'Оператор',
  },
})

const emit = defineEmits([
  'toggle-menu',
  'notifications',
  'profile',
  'settings',
  'logout',
])
</script>

<template>
  <v-app-bar
    flat
    border="b"
    height="64"
    color="surface"
    class="app-topbar"
  >
    <template #prepend>
      <v-app-bar-nav-icon
        v-if="showMenuButton"
        aria-label="Открыть меню"
        @click="emit('toggle-menu')"
      />
    </template>

    <v-app-bar-title class="topbar-title">
      {{ title }}
    </v-app-bar-title>

    <template #append>
      <v-btn
        icon
        variant="text"
        aria-label="Уведомления"
        @click="emit('notifications')"
      >
        <v-badge
          :model-value="notificationsCount > 0"
          :content="notificationsCount"
          color="error"
          max="99"
        >
          <v-icon icon="mdi-bell-outline" />
        </v-badge>
      </v-btn>

      <UserMenu
        :user-name="userName"
        :user-role="userRole"
        @profile="emit('profile')"
        @settings="emit('settings')"
        @logout="emit('logout')"
      />
    </template>
  </v-app-bar>
</template>

<style scoped>
.app-topbar {
  border-color: var(--app-border-color);
}

.topbar-title {
  color: var(--app-text-primary);
  font-size: 17px;
  font-weight: 700;
}

@media (max-width: 599px) {
  .topbar-title {
    font-size: 15px;
  }
}
</style>