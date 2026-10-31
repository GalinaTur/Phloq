<script setup lang="ts">
const {photo, eager = false} = defineProps<{
  photo: Photo
  eager?: boolean
}>();
</script>
<template>
  <article :class="[$style.photoCard, $style[photo.shape]]">
    <div :class="$style.photoFrame">
      <img :src="photo.imageUrl" :alt="photo.title" :loading="eager ? 'eager' : 'lazy'">
      <span :class="$style.category">{{ photo.category }}</span>
    </div>
    <div :class="$style.photoDetails">
      <h2>{{ photo.title }}</h2>
      <span>by {{ photo.author }}</span>
    </div>
  </article>
</template>
<style module>
.photoCard {
  min-width: 0;
}

.photoFrame {
  position: relative;
  overflow: hidden;
  background: #E5E8E0;
  height: 300px;
}

.portrait .photoFrame {
  height: 385px;
}

.square .photoFrame {
  height: 330px;
}


.photoFrame img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform .5s ease;
}

.photoCard:hover img {
  transform: scale(1.045);
}

.category {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 8px 11px;
  background: rgba(255, 255, 255, .91);
  color: #353B32;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
}

.photoDetails {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding-top: 13px;
}

.photoDetails h2 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 18px;
  font-weight: 400;
}

.photoDetails span {
  color: var(--muted);
  font-size: 11px;
  white-space: nowrap;
}

@media (max-width: 900px) {
  .photoFrame, .portrait .photoFrame, .square .photoFrame {
    height: 300px;
  }
}

@media (max-width: 560px) {
  .photoFrame, .portrait .photoFrame, .square .photoFrame {
    height: 330px;
  }
}
</style>

