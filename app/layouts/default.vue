<script setup lang="ts">
import AppHeader from '~/components/ui/AppHeader.vue';
import AppFooter from '~/components/ui/AppFooter.vue';
</script>

<template>
  <div :class="$style.site">
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
<style module>
.site {
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: Arial, Helvetica, sans-serif;
}

.site * {
  box-sizing: border-box;
}

.site a {
  color: inherit;
  text-decoration: none;
}
</style>

