import type { MetadataRoute } from 'next'
import en from '@/messages/en'

// What phones and computers use when Kickombo is installed (plan 0003, A1). The text comes from the
// default catalogue: the manifest is one file for everyone, not per language
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.common.brand,
    short_name: en.common.brand,
    description: en.metadata.shortDescription,
    start_url: '/home',
    scope: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    categories: ['sports', 'social'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
