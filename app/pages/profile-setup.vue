<script setup lang="ts">
import { ref } from "vue";
import styles from "~/assets/css/auth-form.module.css";

definePageMeta({
  pageTransition: {name: "slide-left", mode: "out-in"},
  layout: "auth",
  heading: "Welcome to Phloq.",
  description: "Tell us a little about yourself. You can always change these details later.",
});

const firstName = ref("");
const lastName = ref("");
const bio = ref("");
const country = ref("");
const city = ref("");
const occupation = ref("");
const errorMessage = ref("");
const currentStep = ref(1);

const {user, fetch} = useUserSession();

async function handleSubmit()
{
  if (currentStep.value === 1)
  {
    currentStep.value = 2;
    return;
  }

  errorMessage.value = "";

  const {data, error} = await useApiRequest("/api/users/me/profile", {
    method: "POST",
    body: {
      firstName: firstName.value,
      lastName: lastName.value,
      bio: bio.value,
      country: country.value,
      city: city.value,
      occupation: occupation.value
    }
  });

  if (error)
  {
    errorMessage.value = error;
    return;
  }

  await fetch();

  const publicId = user.value?.publicId;
  await navigateTo(publicId ? `/users/${publicId}` : "/");

}
</script>
<template>
  <main class="setup-page">
    <div class="page-layout">
      <section class="form-panel" aria-labelledby="page-title">
        <div class="form-inner">
          <div class="progress" role="group" :aria-label="`Profile setup step ${currentStep} of 2`">
            <span :class="{ 'progress-active': currentStep >= 1 }"></span>
            <span :class="{ 'progress-active': currentStep >= 2 }"></span>
          </div>
          <form class="profile-form" @submit.prevent="handleSubmit">
            <div v-if="currentStep === 1" :class="[styles.form, 'step-fields']">
              <div :class="styles.field" class="field">
                <label :class="styles.label" for="firstName">First name <span class="required">*</span></label>
                <input id="firstName"
                    name="firstName"
                    v-model="firstName"
                    :class="styles.input"
                    type="text"
                    placeholder="e.g. Luke"
                    maxlength="100"
                    autocomplete="given-name"
                    required />
              </div>
              <div :class="styles.field" class="field">
                <label :class="styles.label" for="lastName">Last name <span class="required">*</span></label>
                <input id="lastName"
                    name="lastName"
                    v-model="lastName"
                    :class="styles.input"
                    type="text"
                    placeholder="e.g. Skywalker"
                    maxlength="100"
                    autocomplete="family-name"
                    required />
              </div>
              <div class="form-footer">
                <span class="required-note"><span>*</span> Required fields</span>
                <button type="submit" :class="[styles.primary, 'primary-button']">Continue <span aria-hidden="true">↗</span></button>
              </div>
            </div>
            <div v-else :class="[styles.form, 'step-fields']">
              <div :class="styles.field" class="field">
                <label :class="styles.label" for="bio">A little about you <span class="optional">Optional</span></label>
                <textarea id="bio"
                    name="bio"
                    v-model="bio"
                    :class="styles.input"
                    rows="3"
                    placeholder="What inspires you? What do you love to photograph?"
                    maxlength="500"></textarea>
                <span class="field-hint">A few words are enough to start.</span>
              </div>
              <div class="field-row">
                <div :class="styles.field" class="field">
                  <label :class="styles.label" for="country">Country <span class="optional">Optional</span></label>
                  <input id="country"
                      name="country"
                      v-model="country"
                      :class="styles.input"
                      type="text"
                      placeholder="Where in the world?"
                      maxlength="100"
                      autocomplete="country-name" />
                </div>
                <div :class="styles.field" class="field">
                  <label :class="styles.label" for="city">City <span class="optional">Optional</span></label>
                  <input id="city" name="city" v-model="city" :class="styles.input" type="text" placeholder="Your current base" maxlength="100" autocomplete="address-level2" />
                </div>
              </div>
              <div :class="styles.field" class="field">
                <label :class="styles.label" for="occupation">Occupation <span class="optional">Optional</span></label>
                <input id="occupation"
                    name="occupation"
                    v-model="occupation"
                    :class="styles.input"
                    type="text"
                    placeholder="e.g. Photographer, designer, dreamer..."
                    maxlength="100"
                    autocomplete="organization-title" />
              </div>
              <div class="form-footer">
                <button type="button" class="back-button" @click="currentStep = 1">Back</button>
                <button type="submit" :class="[styles.primary, 'primary-button']">Finish <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  </main>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

:global(body) {
  margin: 0;
}

:global(*) {
  box-sizing: border-box;
}

.setup-page {
  background: var(--paper);
  color: var(--ink);
  font-family: 'DM Sans', sans-serif;
  position: relative;
  overflow: hidden;
}

.step-count span {
  color: #B8BCB0;
}

.page-layout {
  width: 100%;
  max-width: none;
  margin: 0 auto;
  padding: 0;
  display: block;
  position: relative;
  z-index: 1;
}

.form-panel {
  display: block;
  padding: 0;
}

.story-content h2 {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(36px, 4vw, 61px);
  line-height: 1.13;
  letter-spacing: -1.5px;
  margin: 20px 0;
}

.story-content h2 span {
  color: #C3D3A5;
}

.story-content p {
  max-width: 390px;
  font-size: 13px;
  line-height: 1.9;
  color: #E2E7DE;
}

.photo-credit {
  margin-top: 42px;
  font-size: 9px;
  letter-spacing: 2px;
  color: #D4DFCF;
}

.form-inner {
  width: 100%;
  max-width: 570px;
}

.progress {
  display: flex;
  gap: 7px;
  margin-bottom: 38px;
}

.progress span {
  width: 38px;
  height: 3px;
  border-radius: 3px;
  background: #E0E2D9 linear-gradient(#71855D, #71855D) no-repeat;
  background-size: 0 100%;
  transition: background-size .45s ease;
}

.progress .progress-active {
  background-size: 100% 100%;
}

@media (prefers-reduced-motion: reduce) {
  .progress span {
    transition: none;
  }
}

.section-heading h1 {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(45px, 5vw, 69px);
  letter-spacing: -2.7px;
  margin: 13px 0 13px;
  line-height: 1.1;
}

.section-heading h1 em {
  color: #82916C;
  font-weight: 400;
}

.section-heading p {
  font-size: 13px;
  line-height: 1.8;
  color: #81857D;
  margin: 0 0 35px;
  max-width: 370px;
}

.profile-form {
  gap: 22px;
}

.step-fields {
  display: flex;
  flex-direction: column;
  gap: 22px;
  animation: slide-left 0.5s ease-in-out;
}

@keyframes slide-left {
  from {
    opacity: 0;
    transform: translateX(18px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .step-fields {
    animation: none;
  }
}

.field-row {
  display: grid;
  grid-template-columns:1fr 1fr;
  gap: 17px;
}

.field {
  min-width: 0;
}

.field label {
  color: #3B453B;
}

.required, .required-note span {
  color: #A66D5C;
}

.optional {
  float: right;
  font-size: 10px;
  color: #A4A79D;
  font-weight: 500;
}

.field input, .field textarea {
  width: 100%;
  height: auto;
  border: 1px solid #E3E4DA;
  background: #FFFEFA;
  border-radius: 5px;
  padding: 14px 15px;
  color: var(--ink);
  font: 12px 'DM Sans', sans-serif;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}

.field textarea {
  resize: none;
  min-height: 94px;
  line-height: 1.7;
}

.field input::placeholder, .field textarea::placeholder {
  color: #B3B7AD;
}

.field input:focus, .field textarea:focus {
  border-color: #81936D;
  box-shadow: 0 0 0 3px #81936D1C;
}

.field-hint {
  color: #A4A79D;
  font-size: 10px;
  margin-top: 8px;
}

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-top: 10px;
}

.required-note {
  font-size: 11px;
  color: #9DA197;
}

.primary-button {
  width: auto;
  min-height: 0;
  margin-top: 0;
  border: 0;
  background: #596B4B;
  color: white;
  border-radius: 5px;
  min-width: 190px;
  padding: 17px 24px;
  font: 600 12px 'DM Sans', sans-serif;
  letter-spacing: .3px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 36px;
  transition: background .2s, transform .2s;
}

.primary-button:hover {
  background: #42543A;
  transform: translateY(-1px);
}

.back-button {
  border: 1px solid #D9DCD2;
  background: transparent;
  color: #596B4B;
  border-radius: 5px;
  min-width: 100px;
  padding: 17px 24px;
  font: 600 12px 'DM Sans', sans-serif;
  cursor: pointer;
  transition: background .2s, border-color .2s;
}

.back-button:hover {
  background: #F1F2EC;
  border-color: #AEB7A3;
}

.primary-button span {
  font-size: 18px;
  font-weight: 400;
}

.bottom-note {
  color: #A5A99D;
  font-size: 11px;
  text-align: center;
  margin: 35px 0 0;
}

.bottom-note span {
  color: #84936D;
  margin-left: 4px;
}

@media (max-width: 1000px) {
  .story-content h2 {
    font-size: 39px;
  }
}

@media (max-width: 760px) {
  .site-header {
    height: 70px;
    padding: 0 7%;
  }

  .header-note {
    display: none;
  }

  .form-inner {
    max-width: 540px;
  }

  .section-heading h1 {
    font-size: 52px;
  }
}

@media (max-width: 480px) {
  .field-row {
    grid-template-columns:1fr;
    gap: 22px;
  }

  .form-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .primary-button {
    width: 100%;
  }

  .section-heading h1 {
    font-size: 46px;
  }
}
</style>
