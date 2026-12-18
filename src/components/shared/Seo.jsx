import { useEffect } from 'react'
import { siteUrl } from '@/data/site'

const DEFAULT_IMAGE = '/hero-smile.webp'

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Per-route document metadata — title, description, canonical, Open Graph,
 * Twitter card and robots directive. Runs as a small effect; tags are reused
 * across route changes so nothing duplicates.
 */
export default function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  noIndex = false,
}) {
  useEffect(() => {
    const url = siteUrl + (path === '/' ? '/' : path)
    const imageUrl = /^https?:\/\//.test(image) ? image : siteUrl + image

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow')

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', 'White Dental Clinic')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)
  }, [title, description, path, image, noIndex])

  return null
}
