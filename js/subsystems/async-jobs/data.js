// ============================================================
// Async Jobs Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Queue Infrastructure
        { id: 'redis-queue', name: 'Redis Queue', type: 'database', description: 'Primary queue driver', technology: 'Redis', filePath: 'config/queue.php' },
        { id: 'queue-names', name: 'QueueNames', type: 'model', description: 'Queue channel enum', technology: 'PHP Enum', filePath: 'app/Enums/QueueNames.php' },

        // Product Creation Jobs
        { id: 'finish-producing-job', name: 'FinishProducingProductJob', type: 'queue', description: 'Complete DALL-E image generation', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Make/FinishProducingProductJob.php' },
        { id: 'finish-building-job', name: 'FinishBuildingVariantJob', type: 'queue', description: 'Generate variant mockups', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Make/FinishBuildingVariantJob.php' },
        { id: 'generate-description-job', name: 'GenerateDescriptionJob', type: 'queue', description: 'AI product descriptions', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Make/GenerateDescriptionForProducedProductJob.php' },
        { id: 'upscale-image-job', name: 'UpscaleProducedProductImageJob', type: 'queue', description: 'ClipDrop upscaling', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Made/UpscaleProducedProductImageJob.php' },

        // Order Jobs
        { id: 'finish-order-job', name: 'FinishWorkingOnOrderJob', type: 'queue', description: 'Orchestrate order finalization', technology: 'Laravel Job', filePath: 'app/Jobs/Order/FinishWorkingOnOrderJob.php' },
        { id: 'thank-you-job', name: 'AddThankYouNoteToOrderJob', type: 'queue', description: 'Add thank you note to Printful', technology: 'Laravel Job', filePath: 'app/Jobs/Order/FinishOrder/AddThankYouNoteToOrderJob.php' },

        // Sync Jobs
        { id: 'sync-order-job', name: 'SyncPrintfulOrderJob', type: 'queue', description: 'Sync individual order', technology: 'Laravel Job', filePath: 'app/Jobs/Sync/SyncPrintfulOrderJob.php' },
        { id: 'sync-all-orders-job', name: 'SyncAllPrintfulOrdersJob', type: 'queue', description: 'Dispatch sync for all orders', technology: 'Laravel Job', filePath: 'app/Jobs/Sync/SyncAllPrintfulOrdersJob.php' },
        { id: 'sync-product-job', name: 'SyncPrintfulProductJob', type: 'queue', description: 'Sync individual product', technology: 'Laravel Job', filePath: 'app/Jobs/Sync/SyncPrintfulProductJob.php' },

        // Audit Jobs
        { id: 'audit-order-job', name: 'AuditOrderStatusJob', type: 'queue', description: 'Detect stuck orders', technology: 'Laravel Job', filePath: 'app/Jobs/SanityCheck/AuditOrderStatusJob.php' },
        { id: 'audit-products-job', name: 'AuditStaleProducingProductsJob', type: 'queue', description: 'Find stale builds', technology: 'Laravel Job', filePath: 'app/Jobs/SanityCheck/AuditStaleProducingProductsJob.php' },

        // Sitemap Job
        { id: 'sitemap-job', name: 'GenerateKuttleSitemapJob', type: 'queue', description: 'Generate XML sitemap', technology: 'Laravel Job', filePath: 'app/Jobs/Sitemap/GenerateKuttleSitemapJob.php' },

        // Job Traits
        { id: 'rate-limit-trait', name: 'HandlesPrintfulRateLimitTrait', type: 'service', description: 'Printful rate limiting', technology: 'PHP Trait', filePath: 'app/Traits/Jobs/HandlesPrintfulRateLimitExceptionTrait.php' },
        { id: 'limit-jobs-trait', name: 'LimitMaxQueuedJobsTrait', type: 'service', description: 'Redis-based job limiting', technology: 'PHP Trait', filePath: 'app/Traits/Jobs/LimitMaxQueuedJobsTrait.php' },

        // External Services
        { id: 'openai-dalle', name: 'OpenAI DALL-E', type: 'external', description: 'Image generation API', technology: 'External API' },
        { id: 'openai-chat', name: 'OpenAI Chat', type: 'external', description: 'Text generation API', technology: 'External API' },
        { id: 'clipdrop', name: 'ClipDrop', type: 'external', description: 'Image upscaling API', technology: 'External API' },
        { id: 'printful-api', name: 'Printful API', type: 'external', description: 'Print-on-demand service', technology: 'External API' },
        { id: 'slack', name: 'Slack', type: 'external', description: 'Alert notifications', technology: 'External API' }
    ],
    relationships: [
        // Queue connections
        { from: 'finish-producing-job', to: 'redis-queue', label: 'openai-dalle queue' },
        { from: 'finish-building-job', to: 'redis-queue', label: 'build-variant queue' },
        { from: 'generate-description-job', to: 'redis-queue', label: 'openai-chat queue' },
        { from: 'upscale-image-job', to: 'redis-queue', label: 'clipdrop queue' },
        { from: 'sync-order-job', to: 'redis-queue', label: 'order-sync queue' },
        { from: 'sync-product-job', to: 'redis-queue', label: 'printful-api queue' },

        // External API calls
        { from: 'finish-producing-job', to: 'openai-dalle', label: 'generates image' },
        { from: 'generate-description-job', to: 'openai-chat', label: 'generates text' },
        { from: 'upscale-image-job', to: 'clipdrop', label: 'upscales' },
        { from: 'sync-order-job', to: 'printful-api', label: 'syncs' },
        { from: 'sync-product-job', to: 'printful-api', label: 'syncs' },
        { from: 'thank-you-job', to: 'printful-api', label: 'adds note' },

        // Job orchestration
        { from: 'finish-order-job', to: 'thank-you-job', label: 'batches' },
        { from: 'finish-order-job', to: 'upscale-image-job', label: 'batches' },
        { from: 'sync-all-orders-job', to: 'sync-order-job', label: 'dispatches' },

        // Trait usage
        { from: 'finish-producing-job', to: 'rate-limit-trait', label: 'uses' },
        { from: 'sync-order-job', to: 'rate-limit-trait', label: 'uses' },
        { from: 'sitemap-job', to: 'limit-jobs-trait', label: 'uses' },

        // Audit alerts
        { from: 'audit-order-job', to: 'slack', label: 'alerts' },
        { from: 'audit-products-job', to: 'slack', label: 'alerts' }
    ],
    nodeDetails: {
        'finish-producing-job': {
            title: 'FinishProducingProductJob',
            type: 'Job',
            description: 'Completes product creation by generating DALL-E images and finalizing the product.',
            technology: 'Laravel Job',
            filePath: 'app/Jobs/Product/Make/FinishProducingProductJob.php',
            dependencies: ['MakeProducibleProductService', 'HandlesPrintfulRateLimitTrait']
        },
        'finish-building-job': {
            title: 'FinishBuildingVariantJob',
            type: 'Job',
            description: 'Generates mockups and variant-specific product images with database transactions.',
            technology: 'Laravel Job',
            filePath: 'app/Jobs/Product/Make/FinishBuildingVariantJob.php',
            dependencies: ['MakeBuildableVariantService', 'ProducedProductBroadcastResourceObserver']
        },
        'finish-order-job': {
            title: 'FinishWorkingOnOrderJob',
            type: 'Job',
            description: 'Orchestrates order finalization using job batching for parallel processing.',
            technology: 'Laravel Job',
            filePath: 'app/Jobs/Order/FinishWorkingOnOrderJob.php',
            dependencies: ['OrderService', 'Bus::batch']
        },
        'sync-order-job': {
            title: 'SyncPrintfulOrderJob',
            type: 'Job',
            description: 'Synchronizes individual order status and updates from Printful API.',
            technology: 'Laravel Job',
            filePath: 'app/Jobs/Sync/SyncPrintfulOrderJob.php',
            dependencies: ['PrintfulOrderService', 'HandlesPrintfulRateLimitTrait']
        }
    }
};
