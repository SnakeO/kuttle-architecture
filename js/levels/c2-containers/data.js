// ============================================================
// C2 Containers - Data
// ============================================================

export const data = {
    nodes: [
        { id: 'frontend', name: 'Web Frontend', type: 'frontend', description: 'Single-page application for product creation and shopping', technology: 'Nuxt 3 / Vue 3' },
        { id: 'web-api', name: 'Web API', type: 'container', description: 'RESTful API handling all HTTP requests', technology: 'Laravel / Sanctum Auth' },
        { id: 'mysql', name: 'MySQL Database', type: 'database', description: 'Persistent data storage for users, products, orders', technology: 'MySQL 8.0' },
        { id: 'redis', name: 'Redis', type: 'database', description: 'Caching, sessions, and queue backend', technology: 'Redis 7' },
        { id: 'queue-worker', name: 'Queue Worker', type: 'queue', description: 'Background job processing', technology: 'Laravel Horizon' },
        { id: 's3', name: 'S3 Storage', type: 'external', description: 'Product images and assets', technology: 'AWS S3' },
        { id: 'pusher-container', name: 'Pusher', type: 'external', description: 'Real-time event broadcasting', technology: 'WebSocket' }
    ],
    relationships: [
        { from: 'frontend', to: 'web-api', label: 'REST API calls', technology: 'HTTP / JSON' },
        { from: 'frontend', to: 'pusher-container', label: 'WebSocket events', technology: 'Laravel Echo' },
        { from: 'web-api', to: 'mysql', label: 'Reads/writes data', technology: 'Eloquent ORM' },
        { from: 'web-api', to: 'redis', label: 'Caches responses, sessions', technology: 'Redis Protocol' },
        { from: 'web-api', to: 'queue-worker', label: 'Dispatches jobs', technology: 'Redis Queue' },
        { from: 'web-api', to: 's3', label: 'Stores images', technology: 'S3 SDK' },
        { from: 'web-api', to: 'pusher-container', label: 'Broadcasts events', technology: 'Pusher SDK' },
        { from: 'queue-worker', to: 'mysql', label: 'Processes async tasks' }
    ]
};
