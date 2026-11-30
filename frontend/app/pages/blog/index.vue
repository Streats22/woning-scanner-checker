<template>
  <Transition name="wsc-locale" mode="out-in">
    <div :key="locale" class="main main--blog">
      <section class="wsc-hero" aria-labelledby="blog-title">
        <div class="wsc-container wsc-hero__inner">
          <Transition name="wsc-nav-back" appear>
            <nav class="blog-crumbs" :aria-label="t('guide.breadcrumbAria')">
              <NuxtLink class="wsc-back-link wsc-back-link--on-brand" :to="localePath('/')">
                <span class="wsc-back-link__arrow" aria-hidden="true">←</span>
                <span>{{ t('header.home') }}</span>
              </NuxtLink>
            </nav>
          </Transition>
          <p class="blog-eyebrow">{{ t('blog.eyebrow') }}</p>
          <h1 id="blog-title" class="wsc-hero__title">{{ t('blog.title') }}</h1>
          <p class="wsc-hero__lead">{{ t('blog.lead') }}</p>
        </div>
      </section>

      <div class="wsc-container blog-body">
        <p v-if="!posts.length" class="blog-empty">{{ t('blog.empty') }}</p>
        <ol v-else class="blog-list">
          <li v-for="(post, i) in posts" :key="post.slug" v-reveal="i % 3" class="blog-card">
            <NuxtLink class="blog-card__link" :to="localePath(`${BLOG_PATH}/${post.slug}`)">
              <p class="blog-card__meta">
                <span class="blog-card__tag">{{ post.c.tag }}</span>
                <time :datetime="post.published">{{ formatDate(post.published) }}</time>
                <span aria-hidden="true">·</span>
                <span>{{ t('blog.minutes', { n: post.readingMinutes }) }}</span>
              </p>
              <h2 class="blog-card__title">{{ post.c.title }}</h2>
              <p class="blog-card__excerpt">{{ post.c.excerpt }}</p>
              <span class="blog-card__more">{{ t('blog.readMore') }} <span aria-hidden="true">→</span></span>
            </NuxtLink>
          </li>
        </ol>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { BLOG_PATH, blogPosts } from '~/data/blog'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const baseUrl = useWscSiteBase()

const lang = computed(() => (locale.value === 'en' ? 'en' : 'nl'))

const posts = computed(() =>
  blogPosts.map(p => ({ ...p, c: p[lang.value] })),
)

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(
    lang.value === 'en' ? 'en-GB' : 'nl-NL',
    { day: 'numeric', month: 'long', year: 'numeric' },
  )
}

const blogJsonLd = computed(() => {
  const base = baseUrl.value
  if (!base)
    return null
  const url = `${base}${BLOG_PATH}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        name: t('blog.title'),
        description: t('blog.metaDescription'),
        url,
        inLanguage: lang.value === 'en' ? 'en' : 'nl-NL',
        publisher: { '@id': `${base}/#organization` },
        isPartOf: { '@id': `${base}/#website` },
        blogPost: posts.value.map(p => ({
          '@type': 'BlogPosting',
          headline: p.c.title,
          url: `${url}/${p.slug}`,
          datePublished: p.published,
          dateModified: p.modified,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'De Huur Radar', item: base },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
        ],
      },
    ],
  }
})

useWscSeo({
  title: () => t('blog.metaTitle'),
  description: () => t('blog.metaDescription'),
  path: BLOG_PATH,
})

useHead(() => ({
  meta: [{ name: 'keywords', content: t('blog.keywords') }],
  script: blogJsonLd.value
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(blogJsonLd.value) }]
    : [],
}))
</script>

<style scoped>
.main--blog {
  padding-bottom: 4rem;
}

.blog-crumbs {
  margin: 0 0 0.5rem;
}

.blog-eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--on-brand-muted);
}

.blog-body {
  margin-top: clamp(1.5rem, 4vw, 2.5rem);
}

.blog-empty {
  color: var(--text-secondary);
}

.blog-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.9rem;
  max-width: 52rem;
}

.blog-card {
  border-radius: var(--radius-lg);
  background: var(--surface-elevated);
  transition: box-shadow var(--duration-fast) var(--ease-out), translate var(--duration-fast) var(--ease-out);
}

.blog-card__link {
  display: block;
  padding: clamp(1.15rem, 3vw, 1.6rem);
  border-radius: var(--radius-lg);
  color: inherit;
  text-decoration: none;
}

.blog-card__link:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.blog-card__meta {
  margin: 0 0 0.6rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.6rem;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.blog-card__tag {
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  background: var(--brand-soft);
  color: var(--brand);
  font-weight: 700;
}

.blog-card__title {
  margin: 0 0 0.45rem;
  font-size: clamp(1.2rem, 2.6vw, 1.5rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: var(--text-primary);
}

.blog-card__excerpt {
  margin: 0 0 0.85rem;
  max-width: 70ch;
  line-height: 1.6;
  color: var(--text-secondary);
}

.blog-card__more {
  font-weight: 700;
  color: var(--brand);
}

@media (prefers-reduced-motion: no-preference) {
  .blog-card:hover {
    translate: 0 -2px;
    box-shadow: inset 0 0 0 1.5px var(--border-subtle);
  }
}
</style>
