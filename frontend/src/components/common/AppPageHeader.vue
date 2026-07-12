<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    default: '',
  },

  actionText: {
    type: String,
    default: '',
  },

  actionIcon: {
    type: String,
    default: 'mdi-plus',
  },

  actionColor: {
    type: String,
    default: 'primary',
  },

  showAction: {
    type: Boolean,
    default: true,
  },

  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['action'])
</script>

<template>
  <header class="page-header">
    <div class="page-header__content">
      <div class="d-flex align-center ga-2">
        <v-btn
          v-if="$slots.back"
          icon="mdi-arrow-left"
          variant="text"
          size="small"
        >
          <slot name="back" />
        </v-btn>

        <div>
          <h1 class="page-title">
            {{ title }}
          </h1>

          <p
            v-if="description"
            class="page-description"
          >
            {{ description }}
          </p>
        </div>
      </div>
    </div>

    <div
      v-if="$slots.actions || (showAction && actionText)"
      class="page-header__actions"
    >
      <slot name="actions">
        <v-btn
          :color="actionColor"
          :prepend-icon="actionIcon"
          :loading="loading"
          class="mobile-full-width"
          @click="emit('action')"
        >
          {{ actionText }}
        </v-btn>
      </slot>
    </div>
  </header>
</template>

<style scoped>
.page-header__content {
  min-width: 0;
}

.page-header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

@media (max-width: 599px) {
  .page-header__actions {
    width: 100%;
    flex-direction: column;
  }

  .page-header__actions :deep(.v-btn) {
    width: 100%;
  }
}
</style>