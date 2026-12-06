<script setup lang="ts">
import type {RouteLocationRaw} from "vue-router";

type ButtonVariant = "text" | "primary";

defineOptions({inheritAttrs: false});

const props = withDefaults(defineProps<{
  to?: RouteLocationRaw;
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
}>(), {
  variant: "primary",
  type: "button",
});
</script>

<template>
  <NuxtLink
    v-if="props.to"
    v-bind="$attrs"
    :to="props.to"
    :class="[$style.button, $style[props.variant]]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    v-bind="$attrs"
    :type="props.type"
    :class="[$style.button, $style[props.variant]]"
  >
    <slot />
  </button>
</template>

<style module>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: color .2s, background .2s;
}

.button:focus-visible {
  outline: 3px solid #A8BBA0;
  outline-offset: 3px;
}

.button.text {
  background: transparent;
  color: var(--ink);
  white-space: nowrap;
}

.button.primary {
  padding: 13px 19px;
  border-radius: 4px;
  background: #596B4B;
  color: #FFFFFF;
  white-space: nowrap;
}

.button.primary:hover {
  background: #455B45;
  color: #FFFFFF;
}

.button.primary span {
  margin-left: 13px;
}

.button.primary:disabled {
  opacity: .6;
  cursor: not-allowed;
}

@media (max-width: 560px) {
  .button.primary {
    padding: 11px 14px;
  }
}
</style>
