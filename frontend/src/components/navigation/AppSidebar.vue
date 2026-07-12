<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { mainNavigationItems } from '@/constants/navigation'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: true,
  },

  rail: {
    type: Boolean,
    default: false,
  },

  temporary: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'update:rail',
  'logout',
])

const route = useRoute()

const drawerModel = computed({
  get() {
    return props.modelValue
  },

  set(value) {
    emit('update:modelValue', value)
  },
})

function isActive(routeName) {
  return route.name === routeName
}

function toggleRail() {
  emit('update:rail', !props.rail)
}
</script>

<template>
  <v-navigation-drawer
    v-model="drawerModel"
    :rail="rail"
    :temporary="temporary"
    :permanent="!temporary"
    :width="264"
    :rail-width="72"
    class="app-sidebar"
  >
    <div
      class="sidebar-brand"
      :class="{ 'sidebar-brand--rail': rail }"
    >
      <v-avatar
        color="primary"
        size="44"
        class="flex-shrink-0"
      >
        <v-icon
          icon="mdi-bus"
          size="26"
        />
      </v-avatar>

      <div
        v-if="!rail"
        class="brand-content"
      >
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
      class="sidebar-menu pa-3"
    >
      <v-tooltip
        v-for="item in mainNavigationItems"
        :key="item.routeName"
        :text="item.title"
        location="end"
        :disabled="!rail"
      >
        <template #activator="{ props: tooltipProps }">
          <v-list-item
            v-bind="tooltipProps"
            :to="{ name: item.routeName }"
            :prepend-icon="item.icon"
            :title="item.title"
            :active="isActive(item.routeName)"
            rounded="lg"
            color="primary"
            class="sidebar-menu-item mb-1"
          />
        </template>
      </v-tooltip>
    </v-list>

    <template #append>
      <div class="sidebar-footer pa-3">
        <v-tooltip
          text="Выйти"
          location="end"
          :disabled="!rail"
        >
          <template #activator="{ props: tooltipProps }">
            <v-list-item
              v-bind="tooltipProps"
              prepend-icon="mdi-logout"
              title="Выйти"
              rounded="lg"
              class="mb-2"
              @click="emit('logout')"
            />
          </template>
        </v-tooltip>

        <v-btn
          v-if="!temporary"
          variant="text"
          color="secondary"
          block
          :icon="rail ? 'mdi-chevron-right' : undefined"
          :prepend-icon="rail ? undefined : 'mdi-chevron-left'"
          @click="toggleRail"
        >
          <span v-if="!rail">
            Свернуть
          </span>
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<style scoped>
.app-sidebar {
  border-right: 1px solid var(--app-border-color);
}

.sidebar-brand {
  min-height: 72px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  overflow: hidden;
}

.sidebar-brand--rail {
  justify-content: center;
  padding-inline: 14px;
}

.brand-content {
  min-width: 0;
}

.brand-title {
  overflow: hidden;
  color: var(--app-text-primary);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.brand-subtitle {
  margin-top: 2px;
  overflow: hidden;
  color: var(--app-text-secondary);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-menu {
  overflow-x: hidden;
}

.sidebar-menu-item {
  min-height: 44px;
}

.sidebar-footer {
  border-top: 1px solid var(--app-border-color);
}
</style>