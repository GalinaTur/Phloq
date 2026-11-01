<script setup lang="ts">
import styles from "~/assets/css/auth-form.module.css";

definePageMeta({
  pageTransition: { name: "slide-right", mode: "out-in" },
  layout: "auth",
  heading: "Welcome back.",
  description: "Sign in to continue collecting the moments that matter.",
});

function handleSubmit()
{
  // UI only: connect to authentication API in a later development step.
}
</script>
<template>
  <form :class="styles.form" @submit.prevent="handleSubmit">
    <div :class="styles.field">
      <label :class="styles.label" for="email">Email address</label>
      <input id="email" :class="styles.input" type="email" name="email" placeholder="you@example.com" autocomplete="email" required>
    </div>
    <AuthPasswordField placeholder="Enter your password" autocomplete="current-password" />
    <div :class="styles.options">
      <label :class="styles.checkboxLabel"><input type="checkbox" name="remember">Remember me</label>
      <span :class="styles.note">Password recovery coming later</span>
    </div>
    <button :class="styles.primary" type="submit">Sign in</button>
  </form>
</template>

