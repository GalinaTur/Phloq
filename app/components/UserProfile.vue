<template>
  <div class="profile-page">
    <main>
      <section class="cover" aria-label="Profile cover photograph">
        <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800&q=85" alt="Misty mountains and a quiet lake" />
        <div class="cover-shade"></div>
        <span class="cover-caption">A quiet place to see the world differently.</span>
      </section>
      <div class="content-wrap">
        <section class="profile-intro" aria-label="Photographer profile">
          <div class="identity">
            <img class="avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=85" alt="Portrait of Olivia Bennett" />
            <div class="identity-copy">
              <div class="eyebrow">PHOTOGRAPHER · PORTLAND, OR</div>
              <h1>Olivia Bennett <span class="verified" aria-label="Featured photographer">✳</span></h1>
              <p class="handle">@oliviabennett</p>
            </div>
          </div>
          <div class="profile-actions">
            <button type="button" class="follow-button">Follow <span aria-hidden="true">＋</span></button>
            <button type="button" class="icon-button" aria-label="More options">···</button>
          </div>
        </section>
        <section class="about-row" aria-label="About Olivia">
          <div class="about-copy">
            <p>Finding beauty in the in-between moments. Photographer, slow traveler, and collector of little stories. Usually somewhere between the mountains and the sea.
              <span>✳</span></p>
            <div class="about-meta"><span>↗ &nbsp; oliviabennett.com</span><span>⌁ &nbsp; Joined March 2024</span></div>
          </div>
          <div class="stats" aria-label="Profile statistics">
            <div><strong>128</strong><span>Photos</span></div>
            <div><strong>12.4k</strong><span>Followers</span></div>
            <div><strong>846</strong><span>Following</span></div>
          </div>
        </section>
        <section id="photographs" class="gallery-section">
          <div class="section-top">
            <div>
              <span class="section-kicker">A VISUAL JOURNAL</span>
              <h2>Through my lens<span>.</span></h2>
            </div>
            <span class="photo-count">128 photographs</span>
          </div>
          <div class="tabs" aria-label="Profile sections">
            <span class="tab active-tab">Photographs <span>128</span></span>
            <span id="collections" class="tab">Collections <span>08</span></span>
            <span class="tab">About</span>
          </div>
          <div class="photo-grid">
            <figure class="photo-card tall"><img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85"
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
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600&display=swap');

.profile-page {
  --ink: #28332A;
  --muted: #81867C;
  --olive: #596B4B;
  --paper: #FAF9F5;
  --line: #E9E8E0;
  background: var(--paper);
  color: var(--ink);
  min-height: 100vh;
  font-family: 'DM Sans', sans-serif;
  -webkit-font-smoothing: antialiased
}

.profile-page * {
  box-sizing: border-box
}

.profile-page a {
  color: inherit;
  text-decoration: none
}

.profile-page button {
  font: inherit;
  cursor: pointer
}

.site-header {
  height: 82px;
  padding: 0 max(5.4%, calc((100% - 1390px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  background: var(--paper)
}

.brand, .footer-brand {
  font-size: 33px;
  letter-spacing: -2px;
  font-weight: 700;
  line-height: 1
}

.brand-dot, .footer-brand span {
  color: #9AAA79
}

.main-nav {
  display: flex;
  gap: 39px;
  margin-left: 60px
}

.main-nav a {
  font-size: 13px;
  color: #84887E;
  transition: color .2s
}

.main-nav a:hover, .main-nav a.active {
  color: var(--ink)
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 25px;
  font-size: 13px
}

.sign-in {
  white-space: nowrap
}

.join-button {
  background: var(--olive);
  color: white !important;
  border-radius: 4px;
  padding: 13px 19px;
  white-space: nowrap
}

.join-button span {
  margin-left: 13px
}

.cover {
  height: 330px;
  position: relative;
  overflow: hidden;
  background: #6B796B
}

.cover > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 51%;
  display: block
}

.cover-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(19, 36, 27, .36), transparent 65%), linear-gradient(0deg, rgba(18, 35, 29, .2), transparent 50%)
}

.cover-caption {
  position: absolute;
  bottom: 30px;
  right: 6%;
  color: #FFFFFF;
  font-size: 12px;
  letter-spacing: .06em
}

.content-wrap {
  max-width: 1240px;
  margin: auto;
  padding: 0 30px
}

.profile-intro {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-top: -47px;
  position: relative
}

.identity {
  display: flex;
  align-items: flex-end;
  gap: 25px
}

.avatar {
  height: 136px;
  width: 136px;
  object-fit: cover;
  border-radius: 50%;
  border: 6px solid var(--paper);
  background: #E3E3D9;
  flex-shrink: 0
}

.identity-copy {
  padding-bottom: 9px
}

.eyebrow, .section-kicker {
  font-size: 10px;
  letter-spacing: .19em;
  font-weight: 700;
  color: #8B9680
}

.identity h1 {
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 500;
  font-size: clamp(28px, 3.3vw, 42px);
  letter-spacing: -.035em;
  margin: 9px 0 4px
}

.verified {
  font-family: 'DM Sans', sans-serif;
  font-size: 22px;
  color: #9EAF87;
  vertical-align: middle
}

.handle {
  color: var(--muted);
  font-size: 13px;
  margin: 0
}

.profile-actions {
  display: flex;
  gap: 10px;
  align-self: flex-end;
  margin-bottom: 10px
}

.follow-button {
  background: var(--olive);
  border: 1px solid var(--olive);
  color: white;
  border-radius: 4px;
  padding: 13px 23px;
  font-size: 13px
}

.follow-button span {
  margin-left: 20px;
  font-size: 17px
}

.icon-button {
  background: transparent;
  border: 1px solid #D9DDD3;
  color: var(--ink);
  width: 45px;
  height: 45px;
  border-radius: 4px;
  font-size: 20px;
  letter-spacing: 2px
}

.about-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 50px;
  margin: 40px 0 82px
}

.about-copy {
  max-width: 585px
}

.about-copy > p {
  font-size: 15px;
  line-height: 1.9;
  margin: 0 0 20px;
  color: #596158
}

.about-copy > p span {
  color: #92A57D
}

.about-meta {
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
  font-size: 12px;
  color: #7C8578
}

.stats {
  display: flex;
  gap: 49px;
  padding-right: 10px
}

.stats > div {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center
}

.stats strong {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 28px;
  font-weight: 500
}

.stats span {
  font-size: 11px;
  color: #8C9088
}

.gallery-section {
  padding-bottom: 92px
}

.section-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 28px
}

.section-top h2 {
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 500;
  letter-spacing: -.035em;
  font-size: clamp(30px, 3vw, 41px);
  margin: 9px 0 0
}

.section-top h2 span {
  color: #9AAA79
}

.photo-count {
  color: #9A9D95;
  font-size: 12px;
  padding-bottom: 7px
}

.tabs {
  display: flex;
  gap: 37px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 28px
}

.tab {
  padding: 0 0 16px;
  color: #9B9E97;
  font-size: 13px
}

.tab span {
  font-size: 10px;
  margin-left: 6px
}

.active-tab {
  border-bottom: 2px solid var(--olive);
  color: var(--ink);
  font-weight: 700
}

.photo-grid {
  display: grid;
  grid-template-columns:repeat(3, minmax(0, 1fr));
  gap: 17px
}

.photo-card {
  position: relative;
  aspect-ratio: 1.25;
  overflow: hidden;
  margin: 0;
  background: #E6E8E0;
  border-radius: 3px
}

.photo-card.tall {
  grid-row: span 2;
  aspect-ratio: auto
}

.photo-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .5s ease
}

.photo-card:hover img {
  transform: scale(1.045)
}

.photo-card:after {
  content: '';
  position: absolute;
  inset: 50% 0 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, .48));
  pointer-events: none
}

.photo-card figcaption {
  position: absolute;
  z-index: 1;
  bottom: 19px;
  left: 21px;
  right: 21px;
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 12px;
  color: white
}

.photo-card figcaption strong {
  font-size: 14px;
  font-weight: 600
}

.photo-card figcaption span {
  font-size: 10px;
  opacity: .86;
  white-space: nowrap
}

.gallery-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-top: 35px
}

.gallery-footer > span {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 16px;
  font-style: italic;
  color: #8C9586
}

.view-more {
  border: 1px solid #CBD2C4;
  border-radius: 4px;
  background: transparent;
  color: var(--olive);
  padding: 14px 20px;
  font-size: 12px;
  font-weight: 700
}

.view-more span {
  margin-left: 18px
}

.site-footer {
  border-top: 1px solid var(--line);
  padding: 30px max(5.4%, calc((100% - 1390px) / 2));
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  color: #94998E;
  font-size: 11px
}

.footer-brand {
  color: var(--ink);
  font-size: 25px
}

@media (max-width: 900px) {
  .main-nav {
    margin-left: 0;
    gap: 18px
  }

  .site-header {
    padding: 0 25px
  }

  .about-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 30px;
    margin-bottom: 65px
  }

  .stats {
    gap: 55px
  }

  .photo-grid {
    grid-template-columns:repeat(2, minmax(0, 1fr))
  }

  .photo-card.tall {
    grid-row: span 2
  }

  .profile-intro {
    align-items: flex-end
  }
}

@media (max-width: 620px) {
  .site-header {
    height: 68px;
    padding: 0 18px
  }

  .brand {
    font-size: 29px
  }

  .main-nav, .sign-in {
    display: none
  }

  .join-button {
    padding: 11px 14px
  }

  .cover {
    height: 220px
  }

  .cover-caption {
    font-size: 10px;
    right: 18px;
    bottom: 18px
  }

  .content-wrap {
    padding: 0 18px
  }

  .profile-intro {
    margin-top: -40px;
    display: block
  }

  .identity {
    gap: 13px;
    align-items: flex-end
  }

  .avatar {
    width: 94px;
    height: 94px;
    border-width: 4px
  }

  .identity-copy {
    padding-bottom: 4px
  }

  .eyebrow {
    font-size: 8px
  }

  .identity h1 {
    font-size: 26px;
    margin: 7px 0 3px
  }

  .verified {
    font-size: 16px
  }

  .handle {
    font-size: 11px
  }

  .profile-actions {
    margin: 20px 0 0
  }

  .follow-button {
    flex: 1
  }

  .about-row {
    margin: 26px 0 55px
  }

  .about-copy > p {
    font-size: 14px
  }

  .about-meta {
    gap: 10px 18px
  }

  .stats {
    width: 100%;
    justify-content: space-between;
    gap: 10px
  }

  .stats strong {
    font-size: 25px
  }

  .section-top h2 {
    font-size: 32px
  }

  .photo-count {
    display: none
  }

  .tabs {
    gap: 22px
  }

  .photo-grid {
    gap: 10px
  }

  .photo-card, .photo-card.tall {
    aspect-ratio: 3/4;
    grid-row: auto
  }

  .photo-card figcaption {
    bottom: 10px;
    left: 10px;
    right: 10px;
    display: block
  }

  .photo-card figcaption strong {
    font-size: 11px
  }

  .photo-card figcaption span {
    display: block;
    font-size: 9px;
    margin-top: 3px
  }

  .gallery-footer {
    align-items: stretch;
    flex-direction: column
  }

  .site-footer {
    padding: 25px 18px;
    flex-wrap: wrap
  }

  .site-footer > span:nth-child(2) {
    display: none
  }
}
</style>
