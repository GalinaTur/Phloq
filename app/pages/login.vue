<script setup lang="ts">
import styles from "~/assets/css/auth-form.module.css";

definePageMeta({
  pageTransition: {name: "slide-right", mode: "out-in"},
  layout: "auth",
  heading: "Welcome back.",
  description: "Sign in to continue collecting the moments that matter.",
});

const email = ref("");
const password = ref("");
const errorMessage = ref("");

const {user, fetch} = useUserSession();

async function handleSubmit(): Promise<void>
{
  errorMessage.value = "";
  try
  {
    await $fetch("/api/auth/login", {
      method: "POST",
      body: {
        email: email.value,
        password: password.value,
      }
    });

    await fetch();

    const publicId = user.value?.publicId;
    await navigateTo(publicId ? `/users/${publicId}` : "/");
  }
  catch (submitError: unknown)
  {
    const fetchError = submitError as {
      statusCode?: number;
      data?: { message?: string; data?: { fieldErrors?: Record<string, string[]> } };
    };
    const status = fetchError.statusCode ?? 500;

    if (status >= 500)
    {
      errorMessage.value = "Something went wrong. Please try again.";
      return;
    }

    const fieldErrors = fetchError.data?.data?.fieldErrors;
    const firstFieldError = fieldErrors ? Object.values(fieldErrors).flat()[0] : undefined;
    errorMessage.value = firstFieldError
        ?? fetchError.data?.message
        ?? "Something went wrong.";
  }
}
</script>
<template>
  <form :class="styles.form" @submit.prevent="handleSubmit">
    <div :class="styles.field">
      <label :class="styles.label" for="email">Email address</label>
      <input id="email" v-model="email" :class="styles.input" type="email" name="email" placeholder="you@example.com" autocomplete="email" required>
    </div>
    <AuthPasswordField v-model="password" placeholder="Enter your password" autocomplete="current-password" />
    <div :class="styles.options">
      <label :class="styles.checkboxLabel"><input type="checkbox" name="remember">Remember me</label>
      <span :class="styles.note">Password recovery coming later</span>
    </div>
    <button :class="styles.primary" type="submit">Sign in</button>
    <p v-if="errorMessage" :class="styles.alert" role="alert">{{ errorMessage }}</p>
  </form>
</template>

