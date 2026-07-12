<script setup>
defineProps({
  icon: {
    type: String,
    default: 'mdi-database-off-outline',
  },

  title: {
    type: String,
    default: 'Данные отсутствуют',
  },

  description: {
    type: String,
    default: 'По выбранным параметрам ничего не найдено.',
  },

  actionText: {
    type: String,
    default: '',
  },

  actionIcon: {
    type: String,
    default: 'mdi-plus',
  },
})

const emit = defineEmits(['action'])
</script>

<template>
  <div class="empty-state">
    <v-avatar
      color="primary"
      variant="tonal"
      size="80"
      class="mb-5"
    >
      <v-icon
        :icon="icon"
        size="42"
      />
    </v-avatar>

    <h2 class="text-h6 font-weight-bold">
      {{ title }}
    </h2>

    <p class="empty-state__description">
      {{ description }}
    </p>

    <v-btn
      v-if="actionText"
      color="primary"
      :prepend-icon="actionIcon"
      class="mt-5"
      @click="emit('action')"
    >
      {{ actionText }}
    </v-btn>

    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  width: 100%;
  padding: 48px 24px;
  text-align: center;
}

.empty-state__description {
  max-width: 460px;
  margin: 10px auto 0;
  color: var(--app-text-secondary);
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 599px) {
  .empty-state {
    padding: 36px 18px;
  }
}
</style>