// ============================================================
// C1 System Context - Data
// ============================================================

export const data = {
    nodes: [
        { id: 'customer', name: 'Customer', type: 'person', description: 'End user who creates custom products and makes purchases' },
        { id: 'admin', name: 'Administrator', type: 'person', description: 'System administrator managing products and orders' },
        { id: 'frontend', name: 'Web Frontend', type: 'frontend', description: 'Single-page application for customers and admins', technology: 'Nuxt 3 / Vue 3' },
        { id: 'mugmebro-api', name: 'MugmeBro API', type: 'system', description: 'AI-powered custom product creation and e-commerce platform', technology: 'Laravel 10 / PHP 8.2' },
        { id: 'stripe', name: 'Stripe', type: 'external', description: 'Payment processing platform', technology: 'Stripe API' },
        { id: 'printful', name: 'Printful', type: 'external', description: 'Print-on-demand fulfillment service', technology: 'Printful API' },
        { id: 'openai', name: 'OpenAI', type: 'external', description: 'AI image generation and text processing', technology: 'OpenAI API (DALL-E, GPT)' },
        { id: 'cloudinary', name: 'Cloudinary', type: 'external', description: 'Image storage and CDN delivery', technology: 'Cloudinary API' },
        { id: 'algolia', name: 'Algolia', type: 'external', description: 'Full-text search and indexing', technology: 'Algolia API' },
        { id: 'pusher', name: 'Pusher', type: 'external', description: 'Real-time WebSocket broadcasting', technology: 'Pusher Channels' },
        { id: 'mailerlite', name: 'MailerLite', type: 'external', description: 'Email marketing and newsletters', technology: 'MailerLite API' }
    ],
    relationships: [
        { from: 'customer', to: 'frontend', label: 'Uses web application' },
        { from: 'admin', to: 'frontend', label: 'Uses web application' },
        { from: 'frontend', to: 'mugmebro-api', label: 'REST API calls' },
        { from: 'frontend', to: 'pusher', label: 'WebSocket events' },
        { from: 'mugmebro-api', to: 'stripe', label: 'Processes payments' },
        { from: 'mugmebro-api', to: 'printful', label: 'Fulfills orders' },
        { from: 'mugmebro-api', to: 'openai', label: 'Generates AI content' },
        { from: 'mugmebro-api', to: 'cloudinary', label: 'Stores images' },
        { from: 'mugmebro-api', to: 'algolia', label: 'Indexes products' },
        { from: 'mugmebro-api', to: 'pusher', label: 'Broadcasts events' },
        { from: 'mugmebro-api', to: 'mailerlite', label: 'Sends emails' }
    ]
};
