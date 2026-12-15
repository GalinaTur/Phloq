<script setup lang="ts">
import ProfileCover from "./ProfileCover.vue";
const route = useRoute();
const {data: profile} = await useFetch(() => `/api/users/${route.params.user_id}`);
</script>

<template>
  <div class="profile-page">
    <main>
      <ProfileCover :profile="profile" />
      <div class="content-wrap">
        <section id="photographs" class="gallery-section">
          <div class="tabs" aria-label="Profile sections">
            <span class="tab">About</span>
            <span class="tab active-tab">Photographs <span>128</span></span>
            <span class="tab">Favorites <span>652</span></span>
            <span id="collections" class="tab">Collections <span>08</span></span>
          </div>
          <div class="photo-grid">
            <figure class="photo-card"><img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85"
                alt="Sunlight filtering through a lush forest"
                loading="lazy" />
              <figcaption><strong>Into the green</strong><span>Nature · 2026</span></figcaption>
            </figure>
            <figure class="photo-card"><img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900&q=85"
                alt="Soft evening light over rolling hills"
                loading="lazy" />
              <figcaption><strong>Last light</strong><span>Landscape · 2026</span></figcaption>
            </figure>
            <figure class="photo-card"><img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85" alt="Golden sunrise over a meadow" loading="lazy" />
              <figcaption><strong>Golden hour</strong><span>Travel · 2026</span></figcaption>
            </figure>
            <figure class="photo-card"><img src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=900&q=85"
                alt="Waterfall in a green mountain valley"
                loading="lazy" />
              <figcaption><strong>Somewhere wild</strong><span>Nature · 2025</span></figcaption>
            </figure>
            <figure class="photo-card"><img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85" alt="Layered mountains under a blue sky" loading="lazy" />
              <figcaption><strong>Blue silence</strong><span>Landscape · 2025</span></figcaption>
            </figure>
            <figure class="photo-card"><img src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=900&q=85" alt="Sunlit green hills" loading="lazy" />
              <figcaption><strong>Open spaces</strong><span>Travel · 2025</span></figcaption>
            </figure>
          </div>
          <div class="gallery-footer"><span>Little moments, collected with care.</span>
            <button type="button" class="view-more">View more photographs <span aria-hidden="true">↗</span></button>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.profile-page {
  --ink: #28332A;
  --muted: #667064;
  --olive: #596B4B;
  --paper: #FAF9F5;
  --line: #E9E8E0;

  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: 'DM Sans', sans-serif;
}

.profile-page * {
  box-sizing: border-box;
}

.profile-page button {
  font: inherit;
  cursor: pointer;
}

.profile-page button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.content-wrap {
  width: 100%;
  max-width: 1240px;
  margin-inline: auto;
  padding-inline: 28px;
}

/* =========================
   Profile cover
   ========================= */

/* =========================
   Profile identity
   ========================= */

/* =========================
   Profile statistics
   ========================= */

/* =========================
   Profile actions
   ========================= */

/* =========================
   Profile metadata
   ========================= */

/* =========================
   Biography
   ========================= */

.about-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding-block: 16px;
}

.bio {
  margin: 0;
  max-width: 720px;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* =========================
   Profile navigation
   ========================= */

.gallery-section {
  padding-bottom: 40px;
}

.tabs {
  display: flex;
  gap: 28px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 14px;
  overflow-x: auto;
}

.tab {
  flex-shrink: 0;
  padding: 14px 0 11px;
  color: var(--muted);
  font-size: 13px;
  white-space: nowrap;
  border-bottom: 2px solid transparent;
}

.tab span {
  font-size: 11px;
  margin-left: 5px;
}

.active-tab {
  border-bottom-color: var(--olive);
  color: var(--ink);
  font-weight: 700;
}

/* =========================
   Photo gallery
   ========================= */

.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.photo-card {
  position: relative;
  aspect-ratio: 1.4;
  overflow: hidden;
  margin: 0;
  background: #E6E8E0;
  border-radius: 4px;
}

.photo-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .35s ease;
}

.photo-card:hover img {
  transform: scale(1.035);
}

.photo-card::after {
  content: '';
  position: absolute;
  inset: 40% 0 0;
  background: linear-gradient(
      transparent,
      rgba(0, 0, 0, .65)
  );
  pointer-events: none;
}

.photo-card figcaption {
  position: absolute;
  z-index: 1;
  inset: auto 12px 12px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 3px 8px;
  color: #FFFFFF;
}

.photo-card figcaption strong {
  font-size: 13px;
  font-weight: 600;
}

.photo-card figcaption span {
  font-size: 11px;
}

/* =========================
   Gallery footer
   ========================= */

.gallery-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.gallery-footer > span {
  font-family: 'Sora', Arial, Helvetica, sans-serif;
  font-weight: 200;
  font-size: 14px;
  font-style: italic;
  color: var(--muted);
}

.profile-page .view-more {
  border: 1px solid #CBD2C4;
  border-radius: 4px;
  background: transparent;
  color: var(--olive);
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 700;
  transition: background-color .2s ease,
  border-color .2s ease;
}

.profile-page .view-more:hover {
  background: #F0F1E9;
  border-color: var(--olive);
}

/* =========================
   Tablet
   ========================= */

@media (max-width: 800px) {
  .content-wrap {
    padding-inline: 20px;
  }

  .about-row {
    flex-direction: column;
    gap: 8px;
  }

  .photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* =========================
   Mobile
   ========================= */

@media (max-width: 540px) {
  .content-wrap {
    padding-inline: 16px;
  }

  .about-row {
    padding-block: 12px;
  }

  .bio {
    font-size: 13px;
  }

  .tabs {
    gap: 18px;
  }

  .tab {
    font-size: 12px;
  }

  .photo-grid {
    gap: 6px;
  }

  .photo-card {
    aspect-ratio: 1;
  }

  .photo-card figcaption {
    inset: auto 8px 8px;
  }

  .photo-card figcaption strong {
    font-size: 12px;
  }

  .photo-card figcaption span {
    font-size: 10px;
  }

  .gallery-footer {
    flex-wrap: wrap;
  }
}

/* =========================
   Accessibility
   ========================= */

@media (prefers-reduced-motion: reduce) {
  .photo-card img,
  .profile-page .view-more {
    transition: none;
  }

  .photo-card:hover img {
    transform: none;
  }
}

</style>
