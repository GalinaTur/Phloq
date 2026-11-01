<script setup lang="ts">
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
        <template v-if="loggedIn">
          <NuxtLink :class="$style.signInOut" @click="logout">Sign out <span aria-hidden="true"></span></NuxtLink>
        </template>
        <template v-else>
          <NuxtLink :class="$style.signInOut" to="/login">Sign in</NuxtLink>
          <NuxtLink :class="$style.joinButton" to="/register">Join Phloq <span aria-hidden="true">↗</span></NuxtLink>
        </template>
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
  padding: 23px 5%;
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

.navigation .signInOut {
  margin-left: auto;
  color: var(--ink);
  white-space: nowrap;
}

.navigation .joinButton,
.navigation .joinButton:hover {
  background: #596B4B;
  color: #FFFFFF;
  border-radius: 4px;
  padding: 13px 19px;
  white-space: nowrap;
}

.navigation .joinButton span {
  margin-left: 13px;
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

  .navDivider {
    display: none;
  }

  .navigation .joinButton {
    padding: 11px 14px;
  }
}
</style>
<script setup lang="ts">
</script>