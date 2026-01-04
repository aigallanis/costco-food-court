import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Costco Food Court',
        short_name: 'Costco Food',
        description: 'Order fast, earn rewards, and hunt for deals.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#005DAA', // Costco Blue
        icons: [
            {
                src: '/icon.png', // We will need to ensure an icon exists or use a place holder logic if next handles it. 
                // For now defining standard sizes. In a real scenario we'd generate these.
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    }
}
