<script setup lang="ts">
import styles from "~/components/AuthForm.module.css";

function handleSubmit()
{
  // UI only: registration and password validation will be implemented with the API.
}
</script>
<template>
  <AuthLayout heading="Join the community." description="Create your space to keep, discover, and share beautiful moments.">
    <form :class="styles.form" @submit.prevent="handleSubmit">
      <div :class="styles.field">
        <label :class="styles.label" for="username">Username</label>
        <input id="username" :class="styles.input" name="username" placeholder="Choose a username" autocomplete="username" required minlength="3">
      </div>
      <div :class="styles.field">
        <label :class="styles.label" for="email">Email address</label>
        <input id="email" :class="styles.input" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
      </div>
      <PasswordField placeholder="Create a password" autocomplete="new-password" :minlength="8" />
      <PasswordField id="confirmPassword" label="Confirm password" placeholder="Repeat your password" autocomplete="new-password" />
      <button :class="styles.primary" type="submit">Create account</button>
    </form>
  </AuthLayout>
</template>

