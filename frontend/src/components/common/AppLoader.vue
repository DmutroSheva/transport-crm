<script setup>
defineProps({
  text: {
    type: String,
    default: 'Загрузка данных...',
  },

  size: {
    type: Number,
    default: 48,
  },

  fullHeight: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div
    class="app-loader"
    :class="{ 'app-loader--full-height': fullHeight }"
  >
    <v-progress-circular
      color="primary"
      indeterminate
      :size="size"
      :width="4"
    />

    <p
      v-if="text"
      class="app-loader__text"
    >
      {{ text }}
    </p>
  </div>
</template>

<style scoped>
.app-loader {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 16px;
  padding: 48px 24px;
}

.app-loader--full-height {
  min-height: 50vh;
}

.app-loader__text {
  margin: 0;
  color: var(--app-text-secondary);
  font-size: 14px;
}
</style>