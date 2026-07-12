<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const formRef = ref(null)
const loading = ref(false)
const showPassword = ref(false)

const form = ref({
  email: '',
  password: '',
  remember: false,
})

const emailRules = [
  (value) => Boolean(value) || 'Введите электронную почту',
  (value) => /.+@.+\..+/.test(value) || 'Введите корректную почту',
]

const passwordRules = [
  (value) => Boolean(value) || 'Введите пароль',
  (value) => value.length >= 6 || 'Минимум 6 символов',
]

async function submitLogin() {
  const validation = await formRef.value?.validate()

  if (!validation?.valid) {
    return
  }

  loading.value = true

  try {
    await new Promise((resolve) => {
      setTimeout(resolve, 700)
    })

    await router.push('/')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-card class="app-card login-card">
    <v-card-text class="pa-5 pa-sm-8">
      <div class="text-center mb-7">
        <v-avatar
          color="primary"
          size="68"
          class="mb-4"
        >
          <v-icon
            icon="mdi-bus"
            size="36"
          />
        </v-avatar>

        <h1 class="text-h4 font-weight-bold">
          Transport CRM
        </h1>

        <p class="text-body-2 text-medium-emphasis mt-2">
          Вход в панель оператора
        </p>
      </div>

      <v-form
        ref="formRef"
        @submit.prevent="submitLogin"
      >
        <v-text-field
          v-model.trim="form.email"
          label="Электронная почта"
          type="email"
          autocomplete="email"
          prepend-inner-icon="mdi-email-outline"
          :rules="emailRules"
          class="mb-4"
        />

        <v-text-field
          v-model="form.password"
          label="Пароль"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="current-password"
          prepend-inner-icon="mdi-lock-outline"
          :append-inner-icon="
            showPassword
              ? 'mdi-eye-off-outline'
              : 'mdi-eye-outline'
          "
          :rules="passwordRules"
          class="mb-2"
          @click:append-inner="showPassword = !showPassword"
        />

        <div class="d-flex align-center justify-space-between mb-5">
          <v-checkbox
            v-model="form.remember"
            label="Запомнить меня"
            density="compact"
            hide-details
          />

          <v-btn
            variant="text"
            color="primary"
            size="small"
          >
            Забыли пароль?
          </v-btn>
        </div>

        <v-btn
          type="submit"
          color="primary"
          block
          size="large"
          :loading="loading"
          prepend-icon="mdi-login"
        >
          Войти
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.login-card {
  width: 100%;
}
</style>