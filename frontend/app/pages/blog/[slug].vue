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
            <h2 v-if="block.type === 'h2'" class="post-h2">{{ block.text }}</h2>
            <p v-else-if="block.type === 'p'" class="post-p">
              {{ block.text }}<PostCite :cite="block.cite" />
            </p>
            <ul v-else-if="block.type === 'ul'" class="post-ul">
              <li v-for="(item, j) in block.items" :key="j">
                {{ item }}<PostCite :cite="block.cite?.[j]" />
              </li>
            </ul>
            <aside v-else-if="block.type === 'note'" class="post-note post-inline-only">
              <p class="post-note__title">{{ block.title }}</p>
              <p class="post-note__text">{{ block.text }}<PostCite :cite="block.cite" /></p>
            </aside>
            <div v-else-if="block.type === 'cta'" class="post-cta post-inline-only">
              <p v-if="block.lead" class="post-p">{{ block.lead }}</p>
              <NuxtLink class="wsc-btn wsc-btn--action" :to="localePath(block.to)">{{ block.text }}</NuxtLink>
            </div>
          </template>

          <p class="post-back">
            <NuxtLink :to="localePath(BLOG_PATH)">← {{ t('blog.back') }}</NuxtLink>
          </p>
        </div>

        <aside class="post-aside" aria-labelledby="post-sources-title">
          <div v-if="asideBlocks.length" class="post-aside__extras">
            <template v-for="(block, i) in asideBlocks" :key="i">
              <div v-if="block.type === 'note'" class="post-note">
                <p class="post-note__title">{{ block.title }}</p>
                <p class="post-note__text">{{ block.text }}<PostCite :cite="block.cite" /></p>
              </div>
              <div v-else-if="block.type === 'cta'" class="post-aside__cta">
                <p v-if="block.lead" class="post-aside__lead">{{ block.lead }}</p>
                <NuxtLink class="wsc-btn wsc-btn--action" :to="localePath(block.to)">{{ block.text }}</NuxtLink>
              </div>
            </template>
          </div>
          <section class="post-sources">
            <h2 id="post-sources-title" class="post-sources__title">{{ t('blog.sourcesTitle') }}</h2>
            <p class="post-sources__intro">{{ t('blog.sourcesIntro') }}</p>
            <ol class="post-sources__list">
              <li v-for="(src, n) in post.sources" :id="`bron-${n + 1}`" :key="src.url">
                <span class="post-sources__num" aria-hidden="true">{{ n + 1 }}</span>
                <a :href="src.url" target="_blank" rel="noopener noreferrer">{{ lang === 'nl' ? src.title : src.titleEn }}</a>
              </li>
            </ol>
          </section>
        </aside>
      </div>
    </article>
  </Transition>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { BLOG_PATH, findBlogPost } from '~/data/blog'

/** Bronverwijzing achter een alinea of lijstpunt: [1], [2] linkt naar de bronnenlijst. */
const PostCite = defineComponent({
  props: { cite: { type: Array as PropType<number[]>, default: undefined } },
  setup(props) {
    const { t } = useI18n()
    return () => props.cite?.length
      ? h('sup', { class: 'post-cite' }, ['[', ...props.cite.flatMap((n, i) => [
          ...(i ? [', '] : []),
          h('a', { 'href': `#bron-${n}`, 'aria-label': t('blog.citeAria', { n }) }, String(n)),
        ]), ']'])
      : null
  },
})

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
/** Tipblok en knoppen: op desktop in de zijkolom naast de tekst. */
const asideBlocks = computed(() => c.value.blocks.filter(b => b.type === 'note' || b.type === 'cta'))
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

/* Desktop: tekst links op leesbreedte, bronnen rechts in een vaste kolom. */
@media (min-width: 960px) {
  .post-body {
    grid-template-columns: minmax(0, 1fr) minmax(16rem, 20rem);
    align-items: start;
  }
}

.post-content {
  min-width: 0;
}

.post-h2 {
  margin: 2rem 0 0.6rem;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.02em;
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
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

.post-ul {
  margin: 0 0 1.25rem;
  padding-left: 1.3rem;
  display: grid;
  gap: 0.5rem;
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

.post-aside__extras {
  display: none;
}

@media (min-width: 960px) {
  .post-inline-only {
    display: none;
  }

  .post-aside {
    display: grid;
    gap: 1rem;
  }

  .post-aside__extras {
    display: grid;
    gap: 1rem;
  }

  .post-aside__extras .post-note {
    margin: 0;
  }

  .post-aside__cta {
    display: grid;
    gap: 0.6rem;
    justify-items: start;
  }

  .post-aside__lead {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.5;
    color: var(--text-secondary);
  }
}

.post-aside {
  min-width: 0;
}


.post-sources {
  padding: clamp(1.1rem, 3vw, 1.4rem);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  background: var(--surface-elevated);
}

.post-sources__title {
  margin: 0 0 0.4rem;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.post-sources__intro {
  margin: 0 0 0.9rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.post-sources__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.55rem;
  counter-reset: none;
}

.post-sources__list li {
  display: grid;
  grid-template-columns: 1.6rem minmax(0, 1fr);
  gap: 0.4rem;
  align-items: baseline;
  font-size: 0.92rem;
  line-height: 1.4;
  scroll-margin-top: calc(var(--header-h, 4.5rem) + 1rem);
  border-radius: var(--radius-sm);
  transition: background-color 0.4s ease;
}

.post-sources__list li:target {
  background: var(--accent-muted);
}

.post-sources__num {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  color: var(--text-secondary);
}

.post-sources__list a {
  font-weight: 600;
  overflow-wrap: anywhere;
}

:deep(.post-cite) {
  margin-left: 0.15em;
  font-size: 0.72em;
  line-height: 0;
  white-space: nowrap;
}

:deep(.post-cite a) {
  font-weight: 700;
  text-decoration: none;
}

.post-note :deep(.post-cite a) {
  color: var(--brand-soft);
}

:deep(.post-cite a:hover),
:deep(.post-cite a:focus-visible) {
  text-decoration: underline;
}

.post-back {
  margin: 2.5rem 0 0;
  font-weight: 700;
}
</style>
