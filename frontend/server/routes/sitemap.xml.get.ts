import type { H3Event } from 'h3'
import { getRequestHeader } from 'h3'
import { BLOG_PATH, blogPosts } from '../../app/data/blog'

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function resolveBaseUrl(event: H3Event): string {
  const config = useRuntimeConfig(event)
  const fromEnv = (config.public.siteUrl as string)?.trim().replace(/\/$/, '') || ''
  if (fromEnv)
    return fromEnv

  const host = getRequestHeader(event, 'x-forwarded-host') || getRequestHeader(event, 'host') || ''
  const proto = getRequestHeader(event, 'x-forwarded-proto') || 'https'
  return host ? `${proto}://${host}` : ''
}

export default defineEventHandler((event) => {
  const base = resolveBaseUrl(event)

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')

  if (!base) {
    return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`
  }

  const entries: { loc: string; changefreq: string; priority: string; lastmod?: string }[] = [
    { loc: `${base}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${base}/check`, changefreq: 'weekly', priority: '0.95' },
    { loc: `${base}/huursites`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${base}/oplichting-woning-herkennen`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${base}/faq`, changefreq: 'monthly', priority: '0.85' },
    {
      loc: `${base}${BLOG_PATH}`,
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: blogPosts.map(p => p.modified).sort().at(-1),
    },
    ...blogPosts.map(p => ({
      loc: `${base}${BLOG_PATH}/${p.slug}`,
      changefreq: 'monthly',
      priority: '0.75',
      lastmod: p.modified,
    })),
    { loc: `${base}/aanmelden-huurplatform`, changefreq: 'yearly', priority: '0.4' },
    { loc: `${base}/privacy`, changefreq: 'yearly', priority: '0.2' },
  ]

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    e => `  <url>
    <loc>${escapeXml(e.loc)}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`

  return body
})
