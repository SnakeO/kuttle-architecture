// ============================================================
// Image Processing Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Core Services
        { id: 'image-service', name: 'ImageService', type: 'service', description: 'Core image orchestration, DALL-E, storage', technology: 'Laravel Service', filePath: 'app/Services/Image/ImageService.php' },
        { id: 'upscale-service', name: 'ImageUpscaleService', type: 'service', description: 'ClipDrop async upscaling', technology: 'Laravel Service', filePath: 'app/Services/Image/ImageUpscaleService.php' },
        { id: 'blurhash-service', name: 'ImageBlurHashService', type: 'service', description: 'Progressive placeholder generation', technology: 'Laravel Service', filePath: 'app/Services/Image/ImageBlurHashService.php' },
        { id: 'border-removal-service', name: 'ImageBorderRemovalService', type: 'service', description: 'Portrait border detection/removal', technology: 'Laravel Service', filePath: 'app/Services/Image/ImageBorderRemovalService.php' },
        { id: 'overlay-service', name: 'ImageOverlayService', type: 'service', description: 'Overlay composition', technology: 'Laravel Service', filePath: 'app/Services/Image/ImageOverlayService.php' },

        // Product Image Services
        { id: 'produced-product-image-service', name: 'ProducedProductImageService', type: 'service', description: 'Product image storage/retrieval', technology: 'Laravel Service', filePath: 'app/Services/Image/ProducedProductImageService.php' },
        { id: 'built-variant-image-service', name: 'BuiltVariantImageService', type: 'service', description: 'Variant image management', technology: 'Laravel Service', filePath: 'app/Services/Image/BuiltVariantImageService.php' },

        // Jobs
        { id: 'upscale-job', name: 'UpscaleProducedProductImageJob', type: 'queue', description: 'Async image upscaling', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Made/UpscaleProducedProductImageJob.php' },

        // External
        { id: 'dalle-external', name: 'OpenAI DALL-E', type: 'external', description: 'AI image generation', technology: 'REST API' },
        { id: 'clipdrop-external', name: 'ClipDrop', type: 'external', description: 'Image upscaling', technology: 'REST API' },
        { id: 'cloudinary-external', name: 'Cloudinary', type: 'external', description: 'Image CDN', technology: 'REST API' },
        { id: 's3-external', name: 'AWS S3', type: 'external', description: 'Image storage', technology: 'AWS SDK' },
        { id: 'imagekit-external', name: 'ImageKit', type: 'external', description: 'CDN with transforms', technology: 'CDN' }
    ],
    relationships: [
        // Core service relationships
        { from: 'image-service', to: 'dalle-external', label: 'Generates images' },
        { from: 'image-service', to: 's3-external', label: 'Stores images' },
        { from: 'image-service', to: 'cloudinary-external', label: 'CDN delivery' },
        { from: 'image-service', to: 'imagekit-external', label: 'URL transforms' },

        { from: 'upscale-service', to: 'clipdrop-external', label: 'Async upscaling' },

        // Product image services
        { from: 'produced-product-image-service', to: 'image-service', label: 'Uses' },
        { from: 'built-variant-image-service', to: 'image-service', label: 'Uses' },
        { from: 'built-variant-image-service', to: 'produced-product-image-service', label: 'Uses' },

        // Job relationships
        { from: 'upscale-job', to: 'upscale-service', label: 'Calls' }
    ],
    nodeDetails: {
        'image-service': {
            title: 'ImageService',
            type: 'Service',
            description: 'Central image orchestration handling DALL-E generation, S3 storage, and CDN URL construction.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Image/ImageService.php',
            dependencies: ['OpenAI', 'Cloudinary', 'Intervention/Image', 'S3', 'Cache']
        },
        'upscale-service': {
            title: 'ImageUpscaleService',
            type: 'Service',
            description: 'Handles image upscaling via ClipDrop API with async task polling.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Image/ImageUpscaleService.php',
            dependencies: ['ClipDrop API', 'Intervention/Image']
        },
        'blurhash-service': {
            title: 'ImageBlurHashService',
            type: 'Service',
            description: 'Generate and decode blurhash placeholders for progressive image loading.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Image/ImageBlurHashService.php',
            performance: 'Encode: ~0.15s, Decode: ~1.25s per 1792x1024'
        }
    }
};
