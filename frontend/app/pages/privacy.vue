<template>
  <Transition name="wsc-locale" mode="out-in">
    <article :key="locale" class="main main--privacy">
      <section class="wsc-hero" aria-labelledby="privacy-title">
        <div class="wsc-container wsc-hero__inner">
          <h1 id="privacy-title" class="wsc-hero__title">{{ c.title }}</h1>
          <p class="wsc-hero__lead">{{ c.lead }}</p>
          <p class="privacy-updated">
            {{ c.updatedLabel }}:
            <time :datetime="PRIVACY_MODIFIED">{{ modifiedLabel }}</time>
          </p>
        </div>
      </section>

      <div class="wsc-container privacy-body">
        <div class="privacy-grid">
          <section
            v-for="s in c.sections"
            :key="s.id"
            class="privacy-section"
            :aria-labelledby="`privacy-${s.id}`"
          >
            <h2 :id="`privacy-${s.id}`" class="privacy-h2">{{ s.title }}</h2>
            <p v-for="(p, i) in s.paragraphs" :key="i" class="privacy-text">{{ p }}</p>
            <ul v-if="s.items" class="privacy-list">
              <li v-for="(item, i) in s.items" :key="i">{{ item }}</li>
            </ul>
          </section>
        </div>

        <section class="privacy-contact" aria-labelledby="privacy-contact">
          <h2 id="privacy-contact" class="privacy-h2">{{ c.contactTitle }}</h2>
          <p class="privacy-text">
            {{ c.contactBody }}
            <a :href="`mailto:${PRIVACY_EMAIL}`">{{ PRIVACY_EMAIL }}</a>
          </p>
          <button type="button" class="wsc-btn wsc-btn--action" @click="openCookieSettings">
            {{ c.cookieButton }}
          </button>
        </section>
      </div>
    </article>
  </Transition>
</template>

<script setup lang="ts">
import { PRIVACY_EMAIL, PRIVACY_MODIFIED, PRIVACY_PATH, privacyContent } from '~/data/privacy'

const { locale } = useI18n()
const { openCookieSettings } = useCookieConsent()

const c = computed(() => privacyContent[locale.value === 'en' ? 'en' : 'nl'])

const modifiedLabel = computed(() =>
  new Date(`${PRIVACY_MODIFIED}T12:00:00Z`).toLocaleDateString(
    locale.value === 'en' ? 'en-GB' : 'nl-NL',
    { day: 'numeric', month: 'long', year: 'numeric' },
  ),
)

useWscSeo({
  title: () => c.value.metaTitle,
  description: () => c.value.metaDescription,
  path: PRIVACY_PATH,
})
</script>

<style scoped>
.main--privacy {
  padding-bottom: 4rem;
}

.privacy-updated {
  margin: 1rem 0 0;
  font-size: 0.9rem;
  color: var(--on-brand-muted);
}

.privacy-body {
  margin-top: clamp(1.5rem, 4vw, 2.5rem);
  display: grid;
  gap: clamp(2rem, 5vw, 3rem);
}

.privacy-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 26rem), 1fr));
  gap: 2rem clamp(2rem, 5vw, 4rem);
}

.privacy-h2 {
  margin: 0 0 0.6rem;
  font-size: clamp(1.2rem, 2.4vw, 1.45rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.privacy-text {
  margin: 0 0 0.75rem;
  max-width: 70ch;
  line-height: 1.6;
  color: var(--text-secondary);
}

.privacy-list {
  margin: 0;
  padding-left: 1.3rem;
  display: grid;
  gap: 0.45rem;
  max-width: 70ch;
  line-height: 1.6;
  color: var(--text-secondary);
}

.privacy-contact {
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--surface-elevated);
}
</style>
