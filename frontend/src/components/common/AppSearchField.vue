<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },

  label: {
    type: String,
    default: 'Поиск',
  },

  placeholder: {
    type: String,
    default: 'Введите поисковый запрос',
  },

  clearable: {
    type: Boolean,
    default: true,
  },

  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'update:modelValue',
  'search',
  'clear',
])

const searchValue = computed({
  get() {
    return props.modelValue
  },

  set(value) {
    emit('update:modelValue', value ?? '')
  },
})

function submitSearch() {
  emit('search', searchValue.value)
}

function clearSearch() {
  searchValue.value = ''
  emit('clear')
  emit('search', '')
}
</script>

<template>
  <v-text-field
    v-model="searchValue"
    :label="label"
    :placeholder="placeholder"
    :clearable="clearable"
    :loading="loading"
    prepend-inner-icon="mdi-magnify"
    autocomplete="off"
    @keyup.enter="submitSearch"
    @click:clear="clearSearch"
  />
</template>