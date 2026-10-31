<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const statusCode = computed(() => props.error.statusCode || 500);
const is404 = computed(() => statusCode.value === 404);
const description = computed(() =>
    is404.value
        ? "The moment you are looking for has drifted out of frame. It may have been moved or never existed."
        : "An unexpected error interrupted the view. Please try again in a moment.",
);
useHead({title: () => `${statusCode.value} — Phloq`});
const goHome = () => clearError({redirect: "/"});
</script>
<template>
  <NuxtLayout>
    <section :class="$style.error" aria-labelledby="error-title">
      <div :class="$style.eyebrow"><span :class="$style.eyebrowLine" /> ERROR {{ statusCode }}</div>
      <p :class="$style.code" aria-hidden="true">{{ statusCode }}</p>
      <h1 id="error-title" :class="$style.title">
        <template v-if="is404">Page <em>not found.</em></template>
        <template v-else>Something <em>went wrong.</em></template>
      </h1>
      <p :class="$style.description">{{ description }}</p>
      <button type="button" :class="$style.button" @click="goHome">Back to explore</button>
    </section>
  </NuxtLayout>
</template>
<style module>
.error {
  max-width: 1200px;
  min-height: 60vh;
  margin: 0 auto;
  padding: 64px 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  color: var(--ink, #252923);
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  letter-spacing: 0.2em;
  color: var(--accent, #738B6B);
}

.eyebrowLine {
  width: 40px;
  height: 1px;
  background: currentColor;
}

.code {
  margin: 24px 0 8px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(96px, 20vw, 220px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1px var(--muted, #7D827B);
}

.title {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 400;
  line-height: 1.1;
}

.title em {
  color: var(--accent, #738B6B);
}

.description {
  max-width: 520px;
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--muted, #7D827B);
}

.button {
  margin-top: 40px;
  padding: 14px 28px;
  border: 1px solid var(--ink, #252923);
  border-radius: 999px;
  background: transparent;
  color: var(--ink, #252923);
  font: inherit;
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.button:hover,
.button:focus-visible {
  background: var(--ink, #252923);
  color: var(--paper, #F8F8F4);
}

@media (max-width: 640px) {
  .error {
    padding: 64px 20px;
  }
}
</style>
