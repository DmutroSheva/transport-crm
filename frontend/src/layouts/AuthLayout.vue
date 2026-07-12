<template>
  <v-main class="auth-layout">
    <v-container class="fill-height pa-4 pa-sm-6">
      <v-row
        align="center"
        justify="center"
      >
        <v-col
          cols="12"
          sm="9"
          md="7"
          lg="5"
          xl="4"
        >
          <router-view />
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top left,
      rgba(21, 101, 192, 0.16),
      transparent 34%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(2, 119, 189, 0.1),
      transparent 30%
    ),
    var(--app-background);
}
</style>