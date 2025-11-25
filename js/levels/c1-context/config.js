// ============================================================
// C1 System Context - Configuration
// ============================================================

export const config = {
    title: 'System Context',
    description: 'High-level view of the MugmeBro API system and its external dependencies.',
    keyInsights: [
        'E-commerce platform for AI-generated custom products (mugs, prints)',
        'Guest users supported - converts to registered on checkout',
        'Products go through Build → Produce → Release pipeline',
        'All payments via Stripe Checkout (no stored cards)',
        'Printful handles fulfillment - no inventory management',
        'Real-time updates via Pusher WebSockets',
        'Search powered by Algolia with Laravel Scout',
        'Images stored on Cloudinary CDN',
        'OpenAI DALL-E generates product images',
        'Email marketing via MailerLite integration',
        'Redis for caching and job queues',
        'Laravel Horizon manages queue workers'
    ]
};
