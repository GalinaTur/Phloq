<script setup lang="ts">
const currentUserId = 42;

await navigateTo(`/users/${currentUserId}`);
</script>
<template>
  <div>Redirect...</div>
</template>