<script setup lang="ts">
import styles from "./AuthLayout.module.css";

defineProps<{
  heading: string
  description: string
}>();

const year = new Date().getFullYear();
</script>
<template>
  <main :class="styles.shell">
    <aside :class="styles.visual" aria-label="Photography inspiration">
      <div :class="styles.visualTop">
        <NuxtLink to="/" :class="styles.logo" aria-label="Phloq home">phloq<span>.</span></NuxtLink>
        <span :class="styles.tagline">A home for your stories<br>in photos.</span>
      </div>
      <div :class="styles.visualBottom">
        <span :class="styles.kicker">A SPACE FOR VISUAL STORIES</span>
        <h2>Capture.<br>Organize.<br><em>Share.</em></h2>
        <p>A place for the moments worth keeping and the stories worth sharing.</p>
        <div :class="styles.visualFooter">PHLOQ <span>© {{ year }}</span></div>
      </div>
    </aside>
    <section :class="styles.content">
      <div :class="styles.mobileBrand">
        <NuxtLink to="/" :class="styles.logo">phloq<span>.</span></NuxtLink>
      </div>
      <div :class="styles.formWrap">
        <AuthTabs />
        <div :class="styles.sectionIntro">
          <span :class="styles.sectionEyebrow">YOUR CREATIVE SPACE</span>
          <h1>{{ heading }}</h1>
          <p>{{ description }}</p>
        </div>
        <slot />
      </div>
      <p :class="styles.bottomNote">A little space for the things you see differently.</p>
    </section>
  </main>
</template>

