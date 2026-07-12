<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { mobileNavigationItems } from '@/constants/navigation'

const route = useRoute()
const router = useRouter()

const selectedRouteName = computed({
  get() {
    return route.name
  },

  set(routeName) {
    if (!routeName || routeName === route.name) {
      return
    }

    router.push({
      name: routeName,
    })
  },
})
</script>

<template>
  <v-bottom-navigation
    v-model="selectedRouteName"
    grow
    mandatory
    color="primary"
    height="68"
    class="mobile-navigation"
  >
    <v-btn
      v-for="item in mobileNavigationItems"
      :key="item.routeName"
      :value="item.routeName"
    >
      <v-icon :icon="item.icon" />

      <span class="mobile-navigation-label">
        {{ item.title }}
      </span>
    </v-btn>
  </v-bottom-navigation>
</template>

<style scoped>
.mobile-navigation {
  border-top: 1px solid var(--app-border-color);
}

.mobile-navigation-label {
  font-size: 11px;
}
</style>