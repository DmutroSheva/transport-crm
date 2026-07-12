<script setup>
defineProps({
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
  'profile',
  'settings',
  'logout',
])

function getInitials(name) {
  if (!name) {
    return 'ОП'
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}
</script>

<template>
  <v-menu
    location="bottom end"
    :close-on-content-click="true"
  >
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="text"
        class="user-menu-button px-2"
      >
        <v-avatar
          color="primary"
          size="36"
        >
          <span class="text-caption font-weight-bold text-white">
            {{ getInitials(userName) }}
          </span>
        </v-avatar>

        <div class="user-menu-content d-none d-sm-block ml-2">
          <div class="user-name">
            {{ userName }}
          </div>

          <div class="user-role">
            {{ userRole }}
          </div>
        </div>

        <v-icon
          icon="mdi-chevron-down"
          size="20"
          class="d-none d-sm-inline-flex ml-1"
        />
      </v-btn>
    </template>

    <v-card
      min-width="240"
      class="app-card"
    >
      <v-card-text class="d-flex align-center ga-3">
        <v-avatar
          color="primary"
          size="44"
        >
          <span class="font-weight-bold text-white">
            {{ getInitials(userName) }}
          </span>
        </v-avatar>

        <div>
          <div class="font-weight-bold">
            {{ userName }}
          </div>

          <div class="text-caption text-medium-emphasis">
            {{ userRole }}
          </div>
        </div>
      </v-card-text>

      <v-divider />

      <v-list density="comfortable">
        <v-list-item
          prepend-icon="mdi-account-outline"
          title="Мой профиль"
          @click="emit('profile')"
        />

        <v-list-item
          prepend-icon="mdi-cog-outline"
          title="Настройки"
          @click="emit('settings')"
        />

        <v-divider class="my-1" />

        <v-list-item
          prepend-icon="mdi-logout"
          title="Выйти"
          class="text-error"
          @click="emit('logout')"
        />
      </v-list>
    </v-card>
  </v-menu>
</template>

<style scoped>
.user-menu-button {
  height: 48px;
  text-transform: none;
}

.user-menu-content {
  max-width: 150px;
  text-align: left;
}

.user-name,
.user-role {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-name {
  color: var(--app-text-primary);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
}

.user-role {
  margin-top: 2px;
  color: var(--app-text-secondary);
  font-size: 11px;
}
</style>