<script setup lang="ts">
import AppButton from './AppButton.vue';
const {user, loggedIn, clear} = useUserSession();

async function logout()
{
  await clear();
  await navigateTo("/");
}
</script>
<template>
  <header :class="$style.header">
    <div :class="$style.headerInner">
      <NuxtLink :class="$style.brand" to="/" aria-label="Phloq home">
        <span :class="$style.brandMark" aria-hidden="true">
          <span /><span /><span /><span />
        </span>
        <span>phloq<span :class="$style.brandDot">.</span></span>
      </NuxtLink>
      <nav :class="$style.navigation" aria-label="Main navigation">
        <NuxtLink v-if="loggedIn" :to="`/users/${user?.publicId}`">You</NuxtLink>
        <span v-if="loggedIn" :class="$style.navDivider" aria-hidden="true" />
        <a :class="$style.activeLink" href="/" aria-current="page">Explore</a>
        <a href="#about">About</a>
        <div :class="$style.navigationActions">
          <AppButton v-if="loggedIn" variant="text" @click="logout">Sign out</AppButton>
          <template v-else>
            <AppButton to="/login" variant="text">Sign in</AppButton>
            <AppButton to="/register">Join Phloq <span aria-hidden="true">↗</span></AppButton>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>
<style module>
.header {
  border-bottom: 1px solid #E6E7DF;
  background: rgba(248, 248, 244, .96);
}

.headerInner {
  max-width: 1440px;
  margin: auto;
  padding: 5px 5%;
  display: flex;
  align-items: center;
  gap: 64px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  font-size: 29px;
  font-weight: 800;
  letter-spacing: -2px;
}

.brandDot {
  color: var(--accent);
}

.brandMark {
  width: 27px;
  height: 27px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3px;
  transform: rotate(-12deg);
}

.brandMark span {
  border-radius: 3px;
  background: #809775;
}

.brandMark span:nth-child(2), .brandMark span:nth-child(3) {
  background: #B6C3A8;
}

.navigation {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 35px;
  font-size: 13px;
  font-weight: 600;
}

.navigation a {
  color: #858980;
  transition: color .2s;
}

.navigation a:hover, .navigation .activeLink {
  color: var(--ink);
}

.headerNote {
  margin-left: auto;
  font-size: 12px;
  color: #8E928A;
  letter-spacing: .03em;
}

.navDivider {
  width: 1px;
  height: 16px;
  background: #D5D8CE;
}

.navigationActions {
  display: flex;
  align-items: center;
  gap: 35px;
  margin-left: auto;
}

@media (max-width: 900px) {
  .headerInner {
    gap: 36px;
  }

  .headerNote {
    display: none;
  }
}

@media (max-width: 560px) {
  .headerInner {
    padding: 18px 6%;
    gap: 30px;
  }

  .navigation {
    gap: 20px;
  }

  .navigationActions {
    gap: 20px;
  }

  .navDivider {
    display: none;
  }

}
</style>
