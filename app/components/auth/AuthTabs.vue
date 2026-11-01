<script setup lang="ts">
const tabs = [
  {to: "/login", label: "Sign in"},
  {to: "/register", label: "Create account"},
];

const route = useRoute();
</script>
<template>
  <nav :class="$style.tabs" aria-label="Authentication">
    <NuxtLink
        v-for="tab in tabs"
        :key="tab.to"
        :to="tab.to"
        replace
        :class="[$style.tab, { [$style.active]: route.path === tab.to }]"
        :aria-current="route.path === tab.to ? 'page' : undefined"
    >
      {{ tab.label }}
    </NuxtLink>
  </nav>
</template>
<style module>
.tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  margin-bottom: 28px;
  background: #ECEEE6;
  border-radius: 999px;
}

.tab {
  text-align: center;
  padding: 10px 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: #7D827B;
  text-decoration: none;
  transition: background 0.8s, color 0.8s, box-shadow 0.8s;
}

.tab:hover {
  color: #252923;
}

.active,
.active:hover {
  background: #FFFFFF;
  color: #252923;
  box-shadow: 0 2px 8px rgba(37, 41, 35, .1);
}
</style>

