// ============================================================
// Search & Discovery Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Model
        { id: 'produced-product-searchable', name: 'ProducedProduct (Searchable)', type: 'model', description: 'Product model with Scout trait', technology: 'Eloquent Model + Scout', filePath: 'app/Models/Product/Made/ProducedProduct.php' },

        // Repository
        { id: 'product-repository', name: 'ProducedProductRepository', type: 'repository', description: 'Repository with Indexable trait', technology: 'Laravel Repository', filePath: 'app/Repositories/Product/Made/ProducedProductRepository.php' },

        // Traits
        { id: 'searchable-trait', name: 'Searchable Trait', type: 'trait', description: 'Laravel Scout integration', technology: 'Laravel Scout', filePath: 'vendor/laravel/scout' },
        { id: 'indexable-trait', name: 'Indexable Trait', type: 'trait', description: 'Repository search methods', technology: 'Custom Trait', filePath: 'app/Traits/Repository/Indexable.php' },

        // External
        { id: 'algolia-external', name: 'Algolia', type: 'external', description: 'Search-as-a-service', technology: 'REST API' },

        // Queue
        { id: 'scout-queue', name: 'Scout Queue', type: 'queue', description: 'Async index updates', technology: 'Laravel Queue' }
    ],
    relationships: [
        { from: 'produced-product-searchable', to: 'searchable-trait', label: 'Uses' },
        { from: 'produced-product-searchable', to: 'algolia-external', label: 'Indexed by' },
        { from: 'product-repository', to: 'indexable-trait', label: 'Uses' },
        { from: 'product-repository', to: 'produced-product-searchable', label: 'Searches' },
        { from: 'searchable-trait', to: 'scout-queue', label: 'Queues updates' },
        { from: 'scout-queue', to: 'algolia-external', label: 'Syncs to' }
    ],
    nodeDetails: {
        'produced-product-searchable': {
            title: 'ProducedProduct (Searchable)',
            type: 'Model',
            description: 'Product model implementing Laravel Scout Searchable trait for Algolia integration.',
            technology: 'Eloquent Model + Laravel Scout',
            filePath: 'app/Models/Product/Made/ProducedProduct.php',
            searchableAttributes: ['{locale}_nickname', '{locale}_description']
        },
        'indexable-trait': {
            title: 'Indexable Trait',
            type: 'Trait',
            description: 'Repository trait providing search() method that integrates with Scout.',
            technology: 'Custom Trait',
            filePath: 'app/Traits/Repository/Indexable.php',
            methods: ['index()', 'search()', 'builder()']
        }
    }
};
