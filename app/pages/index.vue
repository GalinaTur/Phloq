<script setup lang="ts">
import styles from "./index.module.css";

type Photo = {
  id: number
  title: string
  category: string
  author: string
  imageUrl: string
  shape: "portrait" | "landscape" | "square"
}

const photos: Photo[] = [
  {
    id: 1,
    title: "Above the clouds",
    category: "Nature",
    author: "Maya Chen",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85",
    shape: "portrait",
  },
  {
    id: 2,
    title: "Quiet corners",
    category: "Architecture",
    author: "Alex Morgan",
    imageUrl: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=85",
    shape: "landscape",
  },
  {
    id: 3,
    title: "Into the wild",
    category: "Wildlife",
    author: "Jordan Lee",
    imageUrl: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1100&q=85",
    shape: "portrait",
  },
  {
    id: 4,
    title: "Golden hour",
    category: "Travel",
    author: "Sam Rivera",
    imageUrl: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1100&q=85",
    shape: "landscape",
  },
  {
    id: 5,
    title: "Little details",
    category: "Macro",
    author: "Noah Kim",
    imageUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=85",
    shape: "square",
  },
  {
    id: 6,
    title: "A slower pace",
    category: "Landscape",
    author: "Taylor Reed",
    imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=85",
    shape: "landscape",
  },
];

const year = new Date().getFullYear();
</script>
<template>
  <div :class="styles.site">
    <header :class="styles.header">
      <div :class="styles.headerInner">
        <NuxtLink :class="styles.brand" to="/" aria-label="Phloq home">
          <span :class="styles.brandMark" aria-hidden="true">
            <span /><span /><span /><span />
          </span>
          <span>phloq<span :class="styles.brandDot">.</span></span>
        </NuxtLink>
        <nav :class="styles.navigation" aria-label="Main navigation">
          <a :class="styles.activeLink" href="#explore" aria-current="page">Explore</a>
          <a href="#about">About</a>
          <span :class="styles.navDivider" aria-hidden="true" />
          <NuxtLink :class="styles.loginLink" to="/login">Log in</NuxtLink>
          <NuxtLink :class="styles.signupButton" to="/register">Sign up</NuxtLink>
        </nav>
        <span :class="styles.headerNote">A space for visual stories</span>
      </div>
    </header>
    <main>
      <section id="explore" :class="styles.intro" aria-labelledby="explore-title">
        <div :class="styles.eyebrow"><span :class="styles.eyebrowLine" /> DISCOVER &amp; BE INSPIRED</div>
        <div :class="styles.introBottom">
          <div>
            <h1 id="explore-title">Explore the <em>extraordinary.</em></h1>
            <p>Beautiful moments, different perspectives, and stories worth sharing.</p>
          </div>
          <span :class="styles.photoCount">01 — 06 <span> / CURATED MOMENTS</span></span>
        </div>
      </section>
      <section :class="styles.gallery" aria-label="Featured photographs">
        <article v-for="photo in photos" :key="photo.id" :class="[styles.photoCard, styles[photo.shape]]">
          <div :class="styles.photoFrame">
            <img :src="photo.imageUrl" :alt="photo.title" :loading="photo.id > 3 ? 'lazy' : 'eager'">
            <span :class="styles.category">{{ photo.category }}</span>
          </div>
          <div :class="styles.photoDetails">
            <h2>{{ photo.title }}</h2>
            <span>by {{ photo.author }}</span>
          </div>
        </article>
      </section>
    </main>
    <footer id="about" :class="styles.footer">
      <span :class="styles.footerBrand">phloq<span :class="styles.brandDot">.</span></span>
      <span>Made for moments worth keeping.</span>
      <span>© {{ year }} Phloq</span>
    </footer>
  </div>
</template>

