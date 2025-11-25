// ============================================================
// C3 Components Overview - Configuration
// ============================================================

export const config = {
    title: 'Web API Components',
    description: 'Subsystems within the Web API container organized by domain. Click any component to drill deeper.',
    keyInsights: [
        // Customer Journey
        'User Management: Guest-to-user conversion, Sanctum auth, role-based permissions',
        'Shopping & Checkout: Cart → Stripe payment → Order creation flow',
        'Orders & Fulfillment: Printful integration, status tracking, shipment notifications',
        // Product Pipeline
        'Product Creation: Build (customize) → Produce (DALL-E) → Release (publish) pipeline',
        'Image Processing: DALL-E generation, ClipDrop upscaling, Cloudinary CDN',
        'Search & Discovery: Algolia indexes via Laravel Scout with async queue',
        // Infrastructure
        'Async Jobs: Redis queues (8 channels), job batching, rate limit handling',
        'Broadcasting: Pusher real-time events for product/order updates',
        'Email & Notifications: MJML templates, MailerLite marketing, Slack alerts'
    ]
};
