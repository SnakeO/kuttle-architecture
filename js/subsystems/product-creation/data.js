// ============================================================
// Product Creation Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Controllers
        { id: 'make-product-controller', name: 'MakePrintfulProductController', type: 'controller', description: 'Product creation entry point', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Product/Make/MakePrintfulProductController.php' },
        { id: 'produced-product-controller', name: 'ProducedProductController', type: 'controller', description: 'Query and manage products', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Product/Made/ProducedProductController.php' },
        { id: 'user-product-controller', name: 'UserProducedProductController', type: 'controller', description: 'User product history', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Product/Made/UserProducedProductController.php' },

        // Services
        { id: 'make-producible-service', name: 'MakeProducibleProductService', type: 'service', description: 'Product creation orchestration', technology: 'Laravel Service', filePath: 'app/Services/Product/Make/MakeProducibleProductService.php' },
        { id: 'make-buildable-service', name: 'MakeBuildableVariantService', type: 'service', description: 'Variant building and mockups', technology: 'Laravel Service', filePath: 'app/Services/Product/Make/MakeBuildableVariantService.php' },
        { id: 'produced-product-service', name: 'ProducedProductService', type: 'service', description: 'Upscaling and deletion', technology: 'Laravel Service', filePath: 'app/Services/Product/Made/ProducedProductService.php' },
        { id: 'base-asset-gen-service', name: 'BaseAssetGenService', type: 'service', description: 'Abstract image generator', technology: 'Laravel Service', filePath: 'app/Services/Product/Make/AssetGen/BaseAssetGenService.php' },

        // Models
        { id: 'produced-product-model', name: 'ProducedProduct', type: 'model', description: 'Created product entity', technology: 'Eloquent Model', filePath: 'app/Models/Product/Made/ProducedProduct.php' },
        { id: 'built-variant-model', name: 'BuiltVariant', type: 'model', description: 'Product variant', technology: 'Eloquent Model', filePath: 'app/Models/Product/Made/BuiltVariant.php' },
        { id: 'built-variant-base-model', name: 'BuiltVariantBase', type: 'model', description: 'Shared variant base image', technology: 'Eloquent Model', filePath: 'app/Models/Product/Made/BuiltVariantBase.php' },
        { id: 'generated-mockup-model', name: 'GeneratedMockup', type: 'model', description: 'Variant mockup images', technology: 'Eloquent Model', filePath: 'app/Models/Product/Made/GeneratedMockup.php' },

        // Jobs
        { id: 'finish-producing-job', name: 'FinishProducingProductJob', type: 'queue', description: 'Async product image generation', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Make/FinishProducingProductJob.php' },
        { id: 'finish-building-job', name: 'FinishBuildingVariantJob', type: 'queue', description: 'Async variant building', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Make/FinishBuildingVariantJob.php' },
        { id: 'generate-description-job', name: 'GenerateDescriptionJob', type: 'queue', description: 'Async description generation', technology: 'Laravel Job', filePath: 'app/Jobs/Product/Make/GenerateDescriptionForProducedProductJob.php' },

        // External
        { id: 'openai-external', name: 'OpenAI DALL-E', type: 'external', description: 'Image generation', technology: 'REST API' },
        { id: 'printful-external', name: 'Printful API', type: 'external', description: 'Product templates', technology: 'REST API' },
        { id: 's3-external', name: 'AWS S3', type: 'external', description: 'Image storage', technology: 'AWS SDK' }
    ],
    relationships: [
        // Controller → Service
        { from: 'make-product-controller', to: 'make-producible-service', label: 'Creates via' },
        { from: 'produced-product-controller', to: 'produced-product-service', label: 'Manages via' },

        // Service → Service
        { from: 'make-producible-service', to: 'make-buildable-service', label: 'Creates variants' },
        { from: 'make-producible-service', to: 'base-asset-gen-service', label: 'Generates images' },
        { from: 'make-buildable-service', to: 'base-asset-gen-service', label: 'Generates mockups' },

        // Service → Jobs
        { from: 'make-producible-service', to: 'finish-producing-job', label: 'Dispatches' },
        { from: 'make-producible-service', to: 'generate-description-job', label: 'Dispatches' },
        { from: 'make-buildable-service', to: 'finish-building-job', label: 'Dispatches' },

        // Service → Model
        { from: 'make-producible-service', to: 'produced-product-model', label: 'Creates' },
        { from: 'make-buildable-service', to: 'built-variant-model', label: 'Creates' },
        { from: 'make-buildable-service', to: 'built-variant-base-model', label: 'Creates' },
        { from: 'make-buildable-service', to: 'generated-mockup-model', label: 'Creates' },

        // External
        { from: 'base-asset-gen-service', to: 'openai-external', label: 'API calls' },
        { from: 'base-asset-gen-service', to: 'printful-external', label: 'Mockup generation' },
        { from: 'base-asset-gen-service', to: 's3-external', label: 'Image storage' }
    ],
    nodeDetails: {
        'make-producible-service': {
            title: 'MakeProducibleProductService',
            type: 'Service',
            description: 'Orchestrates the entire product creation pipeline from user request to finished product with variants and mockups.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Product/Make/MakeProducibleProductService.php',
            dependencies: ['MakeBuildableVariantService', 'AssetGenService', 'ProducedProduct']
        },
        'make-buildable-service': {
            title: 'MakeBuildableVariantService',
            type: 'Service',
            description: 'Manages variant creation including image generation, sibling variants, and mockup generation.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Product/Make/MakeBuildableVariantService.php',
            dependencies: ['BuiltVariantRepository', 'AssetGenService', 'GeneratedMockup']
        },
        'base-asset-gen-service': {
            title: 'BaseAssetGenService',
            type: 'Service',
            description: 'Abstract base class for product-specific image generation. Subclasses: MugAssetGenService, LeggingsAssetGenService, etc.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Product/Make/AssetGen/BaseAssetGenService.php',
            dependencies: ['OpenAiService', 'ImageService', 'MockupGeneratorService']
        },
        'produced-product-model': {
            title: 'ProducedProduct',
            type: 'Model',
            description: 'Represents a created product with prompt options, build options, images, and release status. Supports translations for nickname and description.',
            technology: 'Eloquent Model',
            filePath: 'app/Models/Product/Made/ProducedProduct.php',
            traits: ['Searchable', 'SoftDeletes', 'TranslatableOnBootTrait', 'RecordsResultsModelTrait']
        },
        'finish-producing-job': {
            title: 'FinishProducingProductJob',
            type: 'Job',
            description: 'Async job that generates the product image via DALL-E and creates variants. Runs on OpenAiDalle queue.',
            technology: 'Laravel Job',
            filePath: 'app/Jobs/Product/Make/FinishProducingProductJob.php',
            queue: 'OpenAiDalle',
            timeout: '300s',
            tries: 2
        }
    }
};
