<script setup lang="ts">
import styles from "./AuthTabs.module.css";

const tabs = [
  {href: "/login", label: "Sign in"},
  {href: "/register", label: "Create account"},
];

const route = useRoute();
</script>
<template>
  <nav :class="styles.tabs" aria-label="Authentication">
    <NuxtLink
        v-for="tab in tabs"
        :key="tab.href"
        :to="tab.href"
        replace
        :class="[styles.tab, { [styles.active!]: route.path === tab.href }]"
        :aria-current="route.path === tab.href ? 'page' : undefined"
    >
      {{ tab.label }}
    </NuxtLink>
  </nav>
</template>

