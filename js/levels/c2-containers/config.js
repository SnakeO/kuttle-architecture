// ============================================================
// C2 Containers - Configuration
// ============================================================

export const config = {
    title: 'Container Diagram',
    description: 'Internal structure showing the Web API, databases, queues, and external services.',
    keyInsights: [
        'Laravel 10 with PHP 8.2 - RESTful API with Sanctum auth',
        'MySQL primary database - all business entities',
        'Redis dual-purpose: cache layer + queue backend',
        'S3 for file uploads before Cloudinary processing',
        'Laravel Horizon dashboard for queue monitoring',
        'Pusher for real-time product generation updates',
        'Queue workers handle: image generation, order fulfillment, emails',
        'Database migrations versioned in repository'
    ]
};
