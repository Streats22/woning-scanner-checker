<template>
  <Transition name="wsc-locale" mode="out-in">
    <article :key="locale" class="main main--post">
      <section class="wsc-hero" aria-labelledby="post-title">
        <div class="wsc-container wsc-hero__inner">
          <Transition name="wsc-nav-back" appear>
            <nav class="post-crumbs" :aria-label="t('guide.breadcrumbAria')">
              <NuxtLink class="wsc-back-link wsc-back-link--on-brand" :to="localePath(BLOG_PATH)">
                <span class="wsc-back-link__arrow" aria-hidden="true">←</span>
                <span>{{ t('blog.back') }}</span>
              </NuxtLink>
            </nav>
          </Transition>
          <p class="post-eyebrow">{{ c.tag }}</p>
          <h1 id="post-title" class="wsc-hero__title">{{ c.title }}</h1>
          <p class="wsc-hero__lead">{{ c.excerpt }}</p>
          <p class="post-meta">
            {{ t('blog.published') }}:
            <time :datetime="post.published">{{ formatDate(post.published) }}</time>
            <template v-if="post.modified !== post.published">
              <span aria-hidden="true"> · </span>
              {{ t('blog.updated') }}:
              <time :datetime="post.modified">{{ formatDate(post.modified) }}</time>
            </template>
            <span aria-hidden="true"> · </span>
            {{ t('blog.minutes', { n: post.readingMinutes }) }}
          </p>
        </div>
      </section>

      <div class="wsc-container post-body">
        <div class="post-content">
          <template v-for="(block, i) in c.blocks" :key="i">
            <h2 v-if="block.type === 'h2'" v-reveal class="post-h2">{{ block.text }}</h2>
            <p v-else-if="block.type === 'p'" class="post-p">{{ block.text }}</p>
            <ul v-else-if="block.type === 'ul'" class="post-ul">
              <li v-for="(item, j) in block.items" :key="j">{{ item }}</li>
            </ul>
            <aside v-else-if="block.type === 'note'" v-reveal class="post-note">
              <p class="post-note__title">{{ block.title }}</p>
              <p class="post-note__text">{{ block.text }}</p>
            </aside>
            <p v-else-if="block.type === 'cta'" class="post-cta">
              <NuxtLink class="wsc-btn wsc-btn--action" :to="localePath(block.to)">{{ block.text }}</NuxtLink>
            </p>
          </template>
        </div>

        <section v-if="post.sources.length" class="post-sources" aria-labelledby="post-sources-title">
          <h2 id="post-sources-title" class="post-h2 post-h2--small">{{ t('blog.sourcesTitle') }}</h2>
          <p class="post-p">{{ t('blog.sourcesIntro') }}</p>
          <ul class="post-sources__list">
            <li v-for="src in post.sources" :key="src.url">
              <a :href="src.url" target="_blank" rel="noopener noreferrer">{{ lang === 'nl' ? src.title : src.titleEn }}</a>
            </li>
          </ul>
        </section>

        <p class="post-back">
          <NuxtLink :to="localePath(BLOG_PATH)">← {{ t('blog.back') }}</NuxtLink>
        </p>
      </div>
    </article>
  </Transition>
</template>

<script setup lang="ts">
import { BLOG_PATH, findBlogPost } from '~/data/blog'

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const baseUrl = useWscSiteBase()

const found = findBlogPost(String(route.params.slug ?? ''))
if (!found)
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const post = found

const lang = computed(() => (locale.value === 'en' ? 'en' : 'nl'))
const c = computed(() => post[lang.value])
const path = `${BLOG_PATH}/${post.slug}`

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(
    lang.value === 'en' ? 'en-GB' : 'nl-NL',
    { day: 'numeric', month: 'long', year: 'numeric' },
  )
}

const postJsonLd = computed(() => {
  const base = baseUrl.value
  if (!base)
    return null
  const url = `${base}${path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: c.value.title,
        description: c.value.metaDescription,
        inLanguage: lang.value === 'en' ? 'en' : 'nl-NL',
        url,
        mainEntityOfPage: url,
        image: `${base}/og.png`,
        datePublished: post.published,
        dateModified: post.modified,
        author: { '@id': `${base}/#organization` },
        publisher: { '@id': `${base}/#organization` },
        isPartOf: { '@id': `${base}${BLOG_PATH}#blog` },
        citation: post.sources.map(s => s.url),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'De Huur Radar', item: base },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${base}${BLOG_PATH}` },
          { '@type': 'ListItem', position: 3, name: c.value.title, item: url },
        ],
      },
    ],
  }
})

useWscSeo({
  title: () => c.value.metaTitle,
  description: () => c.value.metaDescription,
  path,
})

useSeoMeta({
  ogType: 'article',
  articlePublishedTime: post.published,
  articleModifiedTime: post.modified,
})

useHead(() => ({
  script: postJsonLd.value
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(postJsonLd.value) }]
    : [],
}))
</script>

<style scoped>
.main--post {
  padding-bottom: 4rem;
}

.post-crumbs {
  margin: 0 0 0.5rem;
}

.post-eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--on-brand-muted);
}

.post-meta {
  margin: 1rem 0 0;
  font-size: 0.9rem;
  color: var(--on-brand-muted);
}

.post-body {
  margin-top: clamp(1.5rem, 4vw, 2.5rem);
  display: grid;
  gap: clamp(2rem, 5vw, 3rem);
}

.post-content {
  max-width: 44rem;
}

.post-h2 {
  margin: 2rem 0 0.6rem;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.25;
}

.post-content > .post-h2:first-child {
  margin-top: 0;
}

.post-h2--small {
  margin-top: 0;
  font-size: clamp(1.2rem, 2.4vw, 1.45rem);
}

.post-p {
  margin: 0 0 1rem;
  max-width: 70ch;
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

.post-ul {
  margin: 0 0 1.25rem;
  padding-left: 1.3rem;
  display: grid;
  gap: 0.5rem;
  max-width: 70ch;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.post-note {
  margin: 1.5rem 0;
  padding: clamp(1.1rem, 3vw, 1.5rem);
  border-radius: var(--radius-lg);
  background: var(--brand);
  color: var(--on-brand);
}

.post-note__title {
  margin: 0 0 0.4rem;
  font-weight: 800;
  font-size: 1.05rem;
}

.post-note__text {
  margin: 0;
  line-height: 1.6;
  color: var(--on-brand-muted);
}

.post-cta {
  margin: 1.25rem 0 0.5rem;
}

.post-sources {
  max-width: 52rem;
}

.post-sources__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 0.4rem 1rem;
}

.post-sources__list a {
  display: inline-block;
  padding: 0.3rem 0;
  font-weight: 600;
  line-height: 1.4;
}

.post-back {
  margin: 0;
  font-weight: 700;
}
</style>
