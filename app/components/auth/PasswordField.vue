<script setup lang="ts">
import styles from "~/assets/css/auth-form.module.css";

const {
  id = "password",
  label = "Password",
  placeholder,
  autocomplete,
  minlength,
} = defineProps<{
  id?: string
  label?: string
  placeholder: string
  autocomplete: "current-password" | "new-password"
  minlength?: number
}>();

const model = defineModel<string>({default: ""});
const show = ref(false);
</script>
<template>
  <div :class="styles.field">
    <label :class="styles.label" :for="id">{{ label }}</label>
    <div :class="styles.inputWrap">
      <input
          :id="id"
          v-model="model"
          :class="[styles.input, styles.passwordInput]"
          :name="id"
          :type="show ? 'text' : 'password'"
          :placeholder="placeholder"
          :autocomplete="autocomplete"
          :minlength="minlength"
          required
      >
      <button
          :class="styles.showButton"
          type="button"
          :aria-label="show ? 'Hide password' : 'Show password'"
          @click="show = !show"
      >
        {{ show ? "Hide" : "Show" }}
      </button>
    </div>
  </div>
</template>

