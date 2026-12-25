import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import career from './src/data/career.json'

const url = 'https://mathijsnabbe.nl'

// Fills the page metadata from career.json, so that stays the only file to edit.
function careerMeta(): Plugin {
  const { name, title, socials } = career.profile
  const heading = `${name} – ${title}`
  const description = `Resume of ${name}, ${title}.`
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: title,
    url,
    sameAs: socials.map(s => s.url),
  }
  return {
    name: 'career-meta',
    transformIndexHtml: () => {
      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: heading.replace(/&/g, '&amp;').replace(/</g, '&lt;') },
        { tag: 'meta', attrs: { name: 'description', content: description } },
        { tag: 'meta', attrs: { property: 'og:title', content: heading } },
        { tag: 'meta', attrs: { property: 'og:description', content: description } },
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:url', content: url } },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person).replace(/</g, '\\u003c'),
        },
      ]
      // Vite prepends by default, which would push <meta charset> past the first 1024 bytes.
      return tags.map(tag => ({ ...tag, injectTo: 'head' }))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), careerMeta()],
})
