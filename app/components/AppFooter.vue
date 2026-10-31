<script setup lang="ts">
const year = new Date().getFullYear();
</script>
<template>
  <footer id="about" :class="$style.footer">
    <span :class="$style.footerBrand">phloq<span :class="$style.brandDot">.</span></span>
    <span>Made for moments worth keeping.</span>
    <span>© {{ year }} Phloq</span>
  </footer>
</template>
<style module>
.footer {
  border-top: 1px solid #E6E7DF;
  max-width: 1440px;
  margin: auto;
  padding: 26px 5% 35px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  color: var(--muted);
  font-size: 11px;
}

.footerBrand {
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -1.5px;
  color: var(--ink);
}

.brandDot {
  color: var(--accent);
}

@media (max-width: 560px) {
  .footer {
    padding: 24px 6%;
    flex-wrap: wrap;
  }

  .footer span:nth-child(2) {
    display: none;
  }
}
</style>

