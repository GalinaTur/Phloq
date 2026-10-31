<script setup lang="ts">
import styles from "~/assets/css/auth-form.module.css";

definePageMeta({
  layout: "auth",
  heading: "One more step.",
  description: "Enter the 6-digit code from your authenticator app to verify your identity.",
});

const code = ref("");

function onInput(event: Event)
{
  const input = event.target as HTMLInputElement;
  code.value = input.value.replace(/\D/g, "").slice(0, 6);
  input.value = code.value;
}

function handleSubmit()
{
  // UI only: TOTP verification requires a real authenticated server-side challenge.
}
</script>
<template>
  <div>
    <form :class="styles.form" @submit.prevent="handleSubmit">
      <div :class="styles.field">
        <label :class="styles.label" for="code">Authentication code</label>
        <input
            id="code"
            :class="[styles.input, styles.codeInput]"
            name="code"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            pattern="[0-9]{6}"
            maxlength="6"
            placeholder="000000"
            :value="code"
            required
            @input="onInput"
        >
      </div>
      <button :class="styles.primary" type="submit" :disabled="code.length !== 6">Verify code</button>
      <p :class="styles.note">Codes usually refresh every 30 seconds. This screen is a visual prototype; verification is not active yet.</p>
    </form>
    <NuxtLink to="/login" :class="[styles.textLink, styles.backLink]">← Back to sign in</NuxtLink>
  </div>
</template>

