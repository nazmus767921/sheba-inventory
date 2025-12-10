import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sheba Inventory',
    short_name: 'Inventory',
    description: 'Inventory management app for Sheba Homeo Hall',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#ffffff',
    icons: [
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      }
    ]
  }
}
// export default function manifest(): MetadataRoute.Manifest {
//   return {
//     name: 'Sheba Inventory',
//     short_name: 'Inventory',
//     description: 'Inventory management app for Sheba Homeo Hall',
//     start_url: '/',
//     display: 'standalone',
//     background_color: '#ffffff',
//     theme_color: '#000000',
//     icons: [
//       {
//         src: '/icon-192x192.png',
//         sizes: '192x192',
//         type: 'image/png',
//       },
//       {
//         src: '/icon-512x512.png',
//         sizes: '512x512',
//         type: 'image/png',
//       },
//     ],
//   }
// }
