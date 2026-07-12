<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

import AppSidebar from '@/components/navigation/AppSidebar.vue'
import AppTopbar from '@/components/navigation/AppTopbar.vue'
import MobileNavigation from '@/components/navigation/MobileNavigation.vue'

const router = useRouter()
const { mdAndUp, smAndDown } = useDisplay()

const drawer = ref(mdAndUp.value)
const rail = ref(false)

const isMobile = computed(() => smAndDown.value)

watch(
  mdAndUp,
  (isDesktop) => {
    drawer.value = isDesktop

    if (!isDesktop) {
      rail.value = false
    }
  },
)

function toggleMobileDrawer() {
  drawer.value = !drawer.value
}

async function logout() {
  await router.push({
    name: 'login',
  })
}

function openNotifications() {
  console.log('Открыть уведомления')
}

function openProfile() {
  console.log('Открыть профиль')
}

function openSettings() {
  console.log('Открыть настройки')
}
</script>

<template>
  <v-layout class="default-layout">
    <AppSidebar
      v-model="drawer"
      v-model:rail="rail"
      :temporary="isMobile"
      @logout="logout"
    />

    <AppTopbar
      :show-menu-button="isMobile"
      :notifications-count="3"
      user-name="Дмитрий Шевченко"
      user-role="Оператор"
      @toggle-menu="toggleMobileDrawer"
      @notifications="openNotifications"
      @profile="openProfile"
      @settings="openSettings"
      @logout="logout"
    />

    <v-main class="main-content">
      <v-container
        fluid
        class="main-container pa-4 pa-md-6"
      >
        <router-view />
      </v-container>
    </v-main>

    <MobileNavigation v-if="isMobile" />
  </v-layout>
</template>

<style scoped>
.default-layout {
  min-height: 100vh;
  background: var(--app-background);
}

.main-content {
  min-height: 100vh;
  padding-bottom: var(--app-mobile-navigation-height);
  background: var(--app-background);
}

.main-container {
  max-width: 1800px;
  margin-inline: auto;
}

@media (min-width: 960px) {
  .main-content {
    padding-bottom: 0;
  }
}
</style>