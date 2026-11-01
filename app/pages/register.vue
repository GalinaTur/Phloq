<script setup lang="ts">
import styles from "~/assets/css/auth-form.module.css";

definePageMeta({
  pageTransition: { name: "slide-left", mode: "out-in" },
  layout: "auth",
  heading: "Join the community.",
  description: "Create your space to keep, discover, and share beautiful moments.",
});

const username = ref("");
const email = ref("");
const password = ref("");
const errorMessage = ref("");

async function handleSubmit(): Promise<void>
{
  try
  {
    await $fetch("/api/users", {
      method: "POST",
      body: {
        username: username.value,
        email: email.value,
        password: password.value,
      },
    });
  }
  catch (submitError: unknown)
  {
    const fetchError = submitError as { data?: { statusMessage?: string, message?: string } };
    errorMessage.value = fetchError.data?.message
      ?? fetchError.data?.statusMessage
        ?? "Something went wrong.";
  }
}
</script>
<template>
  <form :class="styles.form" @submit.prevent="handleSubmit">
    <div :class="styles.field">
      <label :class="styles.label" for="username">Username</label>
      <input id="username" v-model.trim="username" :class="styles.input" name="username" placeholder="Choose a username" autocomplete="username" required minlength="3">
    </div>
    <div :class="styles.field">
      <label :class="styles.label" for="email">Email address</label>
      <input id="email" v-model.trim="email" :class="styles.input" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
    </div>
    <AuthPasswordField placeholder="Create a password" v-model="password" autocomplete="new-password" :minlength="8" />
    <button :class="styles.primary" type="submit">Create account</button>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </form>
</template>

