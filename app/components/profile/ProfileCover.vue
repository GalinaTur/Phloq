<script setup lang="ts">
import type { ProfileData } from "#shared/types/profile.types.ts";

defineProps<{ profile: ProfileData | null | undefined }>();
</script>

<template>
<section class="cover" aria-label="Photographer profile">
        <img
            class="cover-image"
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800&q=85"
            alt="Misty mountains and a quiet lake"
        />
        <div class="cover-shade" aria-hidden="true"></div>
        <div class="content-wrap profile-intro">
          <img
              class="avatar"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=85"
              alt="Profile portrait"
          />
          <div class="identity-copy">
            <h1>{{ profile?.firstName }} {{ profile?.lastName }}</h1>
            <p v-if="profile?.username" class="handle">
              @{{ profile.username }}
            </p>
            <div class="stats" aria-label="Profile statistics">
              <span><strong>128</strong> Photos</span>
              <span><strong>12.4k</strong> Followers</span>
              <span><strong>846</strong> Following</span>
            </div>
          </div>

          <div class="profile-actions">
            <button type="button" class="follow-button">
              Follow <span aria-hidden="true">＋</span>
            </button>
            <button
                type="button"
                class="icon-button"
                aria-label="More options"
            >
              ···
            </button>
          </div>
          <div class="about-meta">
            <span v-if="profile?.city || profile?.country">
        {{ [profile.city, profile.country].filter(Boolean).join(" · ") }}
      </span>
            <span v-if="profile?.joinYear">
        Joined {{ profile.joinYear }}
      </span>
          </div>
        </div>
      </section>
</template>

<style scoped>


.cover * {
  box-sizing: border-box;
}

.cover button {
  font: inherit;
  cursor: pointer;
}

.cover button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.content-wrap {
  width: 100%;
  max-width: 1240px;
  margin-inline: auto;
  padding-inline: 28px;
}

.cover {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  min-height: 230px;
  padding-top: 56px;
  background: #536052;
  overflow: hidden;
}

.cover-image, .cover-shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.cover-image {
  z-index: -2;
  object-fit: cover;
  object-position: center 51%;
}

.cover-shade {
  z-index: -1;
  background: linear-gradient(
      to top,
      rgba(16, 27, 20, .92) 0%,
      rgba(16, 27, 20, .65) 35%,
      rgba(16, 27, 20, .18) 75%,
      transparent 100%
  );
}

.profile-intro {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr) minmax(0, 260px);
  grid-template-areas:
    "avatar identity actions"
    "avatar identity metadata";
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 20px;
  row-gap: 10px;
  padding-block: 22px;
  color: #FFFFFF;
}

.avatar {
  grid-area: avatar;
  display: block;
  width: 88px;
  height: 88px;
  object-fit: cover;
  border: 3px solid rgba(255, 255, 255, .9);
  border-radius: 50%;
  background: #E3E3D9;
  box-shadow: 0 4px 16px rgba(0, 0, 0, .15);
}

.identity-copy {
  grid-area: identity;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

.identity-copy h1 {
  margin: 0;
  font-family: 'Sora', Arial, Helvetica, sans-serif;
  font-weight: 800;
  font-size: clamp(23px, 2.5vw, 32px);
  line-height: 1.2;
  letter-spacing: -.025em;
  overflow-wrap: anywhere;
}

.handle {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.4;
  color: rgba(255, 255, 255, .75);
  overflow-wrap: anywhere;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 18px;
  margin-top: 12px;
  font-size: 12px;
  line-height: 1.5;
  color: rgba(255, 255, 255, .8);
}

.stats > span {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  white-space: nowrap;
}

.stats strong {
  font-size: 13px;
  font-weight: 700;
  color: #FFFFFF;
}

.profile-actions {
  grid-area: actions;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  align-self: end;
  gap: 8px;
}

.cover .follow-button, .cover .icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-height: 36px;
  border-radius: 5px;
  color: #FFFFFF;
  transition: background-color .2s ease,
  border-color .2s ease;
}

.cover .follow-button {
  gap: 12px;
  padding: 0 16px;
  background: var(--olive);
  border: 1px solid #829374;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.follow-button span {
  margin: 0;
  font-size: 15px;
  line-height: 1;
}

.cover .follow-button:hover {
  background: #6D805E;
  border-color: #A0AF94;
}

.cover .icon-button {
  flex-shrink: 0;
  width: 36px;
  padding: 0;
  background: rgba(255, 255, 255, .08);
  border: 1px solid rgba(255, 255, 255, .4);
  font-size: 21px;
  line-height: 1;
  backdrop-filter: blur(8px);
}

.cover .icon-button:hover {
  background: rgba(255, 255, 255, .18);
  border-color: rgba(255, 255, 255, .7);
}

.about-meta {
  grid-area: metadata;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  align-self: start;
  gap: 3px;
  min-width: 0;
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  text-align: right;
  color: rgba(255, 255, 255, .75);
  overflow-wrap: anywhere;
}

.about-meta .occupation {
  font-size: 12px;
  font-weight: 500;
  color: #FFFFFF;
}

.about-meta:empty {
  display: none;
}

@media (max-width: 800px) {
  .content-wrap {
    padding-inline: 20px;
  }

  .cover {
    min-height: 210px;
    padding-top: 48px;
  }

  .profile-intro {
    grid-template-columns: 76px minmax(0, 1fr) auto;
    grid-template-areas:
      "avatar identity actions"
      "avatar metadata metadata";
    column-gap: 16px;
    row-gap: 10px;
    padding-block: 20px;
  }

  .avatar {
    width: 76px;
    height: 76px;
    align-self: start;
  }

  .identity-copy h1 {
    font-size: 25px;
  }

  .profile-actions {
    align-self: center;
  }

  .stats {
    gap: 4px 12px;
    margin-top: 8px;
  }

  .about-meta {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: flex-start;
    gap: 4px 14px;
    text-align: left;
  }
}

@media (max-width: 540px) {
  .content-wrap {
    padding-inline: 16px;
  }

  .cover {
    min-height: 210px;
    padding-top: 36px;
  }

  .profile-intro {
    grid-template-columns: 64px minmax(0, 1fr);
    grid-template-areas:
      "avatar identity"
      "metadata metadata"
      "actions actions";
    column-gap: 14px;
    row-gap: 14px;
    padding-block: 18px;
  }

  .avatar {
    width: 64px;
    height: 64px;
    border-width: 2px;
    align-self: start;
  }

  .identity-copy h1 {
    font-size: 23px;
  }

  .handle {
    margin-top: 3px;
    font-size: 12px;
  }

  .stats {
    margin-top: 8px;
    gap: 4px 12px;
    font-size: 11px;
  }

  .stats strong {
    font-size: 12px;
  }

  .about-meta {
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, .15);
    gap: 4px 12px;
  }

  .profile-actions {
    justify-content: flex-start;
  }

  .cover .follow-button, .cover .icon-button {
    height: 44px;
    min-height: 44px;
  }

  .cover .follow-button {
    flex: 1;
  }

  .cover .icon-button {
    width: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover .follow-button, .cover .icon-button {
    transition: none;
  }
}
</style>
