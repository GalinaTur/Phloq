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
        <a :class="$style.activeLink" href="#explore" aria-current="page">Explore</a>
        <a href="#about">About</a>
        <span :class="$style.navDivider" aria-hidden="true" />
        <NuxtLink :class="$style.loginLink" to="/login">Log in</NuxtLink>
        <NuxtLink :class="$style.signupButton" to="/register">Sign up</NuxtLink>
      </nav>
      <span :class="$style.headerNote">A space for visual stories</span>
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

.navigation .loginLink {
  position: relative;
  padding: 6px 2px;
  color: var(--ink);
}

.navigation .loginLink::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .25s ease;
}

.navigation .loginLink:hover::after,
.navigation .loginLink:focus-visible::after {
  transform: scaleX(1);
}

.navigation .signupButton {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 999px;
  color: #FFFFFF;
  letter-spacing: .02em;
  background: linear-gradient(135deg, #809775, var(--accent));
  box-shadow: 0 6px 16px rgba(115, 139, 107, .3);
  transition: transform .2s ease, box-shadow .2s ease;
}

.navigation .signupButton:hover,
.navigation .signupButton:focus-visible {
  color: #FFFFFF;
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(115, 139, 107, .4);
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

  .navigation .signupButton {
    padding: 8px 14px;
  }
}
</style>

