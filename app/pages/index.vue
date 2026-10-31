<script setup lang="ts">
const {data: photos} = await useFetch("/api/photos", {default: () => []});
</script>
<template>
  <div>
    <section id="explore" :class="$style.intro" aria-labelledby="explore-title">
      <div :class="$style.eyebrow"><span :class="$style.eyebrowLine" /> DISCOVER &amp; BE INSPIRED</div>
      <div :class="$style.introBottom">
        <div>
          <h1 id="explore-title">Explore the <em>extraordinary.</em></h1>
          <p>Beautiful moments, different perspectives, and stories worth sharing.</p>
        </div>
        <span :class="$style.photoCount">01 — 06 <span> / CURATED MOMENTS</span></span>
      </div>
    </section>
    <section :class="$style.gallery" aria-label="Featured photographs">
      <PhotoCard v-for="(photo, index) in photos" :key="photo.id" :photo="photo" :eager="index < 3" />
    </section>
  </div>
</template>
<style module>
.intro {
  max-width: 1440px;
  margin: auto;
  padding: 77px 5% 42px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 11px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .23em;
  color: var(--accent);
}

.eyebrowLine {
  width: 25px;
  height: 1px;
  background: var(--accent);
}

.introBottom {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
}

.intro h1 {
  margin: 17px 0 13px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(40px, 5.1vw, 76px);
  font-weight: 400;
  line-height: 1.09;
  letter-spacing: -.045em;
}

.intro h1 em {
  color: var(--accent);
  font-weight: 400;
}

.intro p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--muted);
}

.photoCount {
  padding-bottom: 5px;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .08em;
}

.photoCount span {
  color: #9B9E97;
  font-size: 10px;
  font-weight: 400;
}

.gallery {
  max-width: 1440px;
  margin: auto;
  padding: 0 5% 100px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px 22px;
}

@media (max-width: 900px) {
  .gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .photoCount {
    display: none;
  }
}

@media (max-width: 560px) {
  .intro {
    padding: 56px 6% 30px;
  }

  .intro h1 {
    font-size: 42px;
  }

  .gallery {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 0 6% 70px;
  }
}
</style>

