<script setup lang="ts">
const { user } = useUserSession();
const publicId = user.value?.publicId;

await navigateTo(publicId ? `/users/${encodeURIComponent(publicId)}` : "/login", { replace: true });
</script>
<template>
  <div>Redirect...</div>
</template>