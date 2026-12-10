<script setup lang="ts">
import AppButton from '~/components/ui/AppButton.vue';
const route = useRoute();
const {loggedIn} = useUserSession();

const year = new Date().getFullYear();
</script>
<template>
  <main :class="$style.shell">
    <aside :class="$style.visual" aria-label="Photography inspiration">
      <div :class="$style.visualTop">
        <NuxtLink to="/" :class="$style.logo" aria-label="Phloq home">phloq<span>.</span></NuxtLink>
        <span :class="$style.tagline">A home for your stories<br>in photos.</span>
      </div>
      <div :class="$style.visualBottom">
        <span :class="$style.kicker">A SPACE FOR VISUAL STORIES</span>
        <h2>Capture.<br>Organize.<br><em>Share.</em></h2>
        <p>A place for the moments worth keeping and the stories worth sharing.</p>
        <div :class="$style.visualFooter">PHLOQ <span>© {{ year }}</span></div>
      </div>
    </aside>
    <section :class="$style.content">
      <div :class="$style.mobileBrand">
        <NuxtLink to="/" :class="$style.logo">phloq<span>.</span></NuxtLink>
      </div>
      <div :class="$style.formWrap">
        <AuthTabs v-if="!loggedIn" />
        <div :class="$style.sectionIntro">
          <span :class="$style.sectionEyebrow">YOUR CREATIVE SPACE</span>
        <AppButton :class="$style.signInOut" variant="text" @click="logout">Sign out</AppButton>
          <h1>{{ route.meta.heading }}</h1>
          <p>{{ route.meta.description }}</p>
        </div>
        <slot />
      </div>
      <p :class="$style.bottomNote">A little space for the things you see differently.</p>
    </section>
  </main>
</template>
<style module>
.shell {
  min-height: 100dvh;
  display: grid;
  grid-template-columns: 49% 51%;
  background: var(--paper);
  color: var(--ink);
  font-family: Arial, Helvetica, sans-serif;
}

.shell * {
  box-sizing: border-box;
}

.shell a {
  color: inherit;
  text-decoration: none;
}

.visual {
  min-height: 100dvh;
  padding: 42px clamp(30px, 5vw, 88px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #FFFFFF;
  background: linear-gradient(180deg, rgba(20, 27, 23, .24) 0%, rgba(16, 23, 20, .1) 38%, rgba(12, 20, 15, .8) 100%), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85') center/cover no-repeat;
}

.visualTop {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.logo {
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -2.7px;
  line-height: 1;
}

.logo span {
  color: #B6C3A8;
}

.tagline {
  font-family: Georgia, serif;
  font-size: 14px;
  line-height: 1.5;
  text-align: right;
}

.visualBottom {
  max-width: 510px;
}

.kicker, .sectionEyebrow {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .23em;
}

.kicker {
  color: #D3E1CF;
}

.visualBottom h2 {
  font: 400 clamp(52px, 5.3vw, 86px)/.99 Georgia, 'Times New Roman', serif;
  letter-spacing: -.055em;
  margin: 18px 0 22px;
}

.visualBottom h2 em {
  color: #C9D7C3;
  font-weight: 400;
}

.visualBottom p {
  font-size: 15px;
  line-height: 1.8;
  max-width: 360px;
  color: #F2F4F0;
}

.visualFooter {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #FFFFFF55;
  margin-top: 65px;
  padding-top: 18px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .18em;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: clamp(24px, 9vh, 90px) 36px 28px;
}

.formWrap {
  width: min(100%, 420px);
  margin: 0;
  padding: 8px 0;
}

@media (min-width: 681px) and (max-height: 900px) {
  .content {
    padding: 20px 36px 16px;
  }

  .sectionIntro h1 {
    font-size: 36px;
    margin: 10px 0 8px;
  }

  .sectionIntro p {
    margin-bottom: 20px;
  }

  .formWrap {
    --auth-gap: 12px;
  }
}

.sectionEyebrow {
  color: var(--accent);
}

.sectionIntro h1 {
  font: 400 clamp(39px, 3.4vw, 54px)/1.1 Georgia, 'Times New Roman', serif;
  letter-spacing: -.045em;
  margin: 16px 0 12px;
}

.sectionIntro p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
  margin: 0 0 37px;
}

.bottomNote {
  margin: auto 0 0;
  padding-top: 16px;
  color: #9A9F97;
  font-size: 11px;
}

.mobileBrand {
  display: none;
}

@media (max-width: 850px) {
  .shell {
    grid-template-columns:40% 60%;
  }

  .visual {
    padding: 32px 24px;
  }

  .visualBottom h2 {
    font-size: 50px;
  }

  .tagline {
    display: none;
  }
}

@media (max-width: 680px) {
  .shell {
    display: block;
  }

  .visual {
    display: none;
  }

  .content {
    min-height: 100dvh;
    padding: 28px 25px;
  }

  .mobileBrand {
    display: block;
    width: min(100%, 420px);
  }

  .mobileBrand .logo {
    font-size: 30px;
  }

  .formWrap {
    padding: 48px 0;
  }

  .sectionIntro h1 {
    font-size: 43px;
  }
}
</style>

