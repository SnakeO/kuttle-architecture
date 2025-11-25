// ============================================================
// Product Listing Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

const data = {
    pageName: 'Product Listing Page',
    filePath: 'pages/view/leggings/index.vue',
    components: [
        { id: 'product-grid', name: 'ProductGrid', description: 'Main product grid', filePath: 'src/components/product/grid/ProductGrid.vue' },
        { id: 'product-search', name: 'ProductSearch', description: 'Search input', filePath: 'src/components/product/search/ProductSearch.vue' },
        { id: 'product-filters', name: 'ProductFilters', description: 'Filter sidebar', filePath: 'src/components/product/filter/ProductFilters.vue' },
        { id: 'product-tile', name: 'ProductTile', description: 'Product card', filePath: 'src/components/product/grid/tile/ProductTile.vue' },
        { id: 'pagination', name: 'Pagination', description: 'Page navigation', filePath: 'src/components/ui/pagination/Pagination.vue' },
        { id: 'show-builder-btn', name: 'ShowBuilderBtn', description: 'Create product CTA', filePath: 'src/components/product/build/ShowBuilderBtn.vue' }
    ],
    stores: [
        { id: 'use-product-search', name: 'useProductSearch', description: 'Search query state' },
        { id: 'use-product-filters', name: 'useProductFilters', description: 'Active filter state' },
        { id: 'use-product-pages', name: 'useProductPages', description: 'Pagination & caching' }
    ],
    apis: [
        { id: 'product-api', name: 'productApi', description: 'Product queries' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Product Listing Page"]
        listingVue["<b>pages/view/leggings/index.vue</b><br/><small>Browse & Search</small>"]
    end

    subgraph components["Vue Components"]
        productSearch["<b>ProductSearch</b><br/><small>Search Input</small>"]
        productFilters["<b>ProductFilters</b><br/><small>Filter Sidebar</small>"]
        productGrid["<b>ProductGrid</b><br/><small>Product Grid</small>"]
        productTile["<b>ProductTile</b><br/><small>Product Card</small>"]
        pagination["<b>Pagination</b><br/><small>Page Nav</small>"]
        builderBtn["<b>ShowBuilderBtn</b><br/><small>Create CTA</small>"]
    end

    subgraph stores["Pinia Stores"]
        useSearch["<b>useProductSearch</b>"]
        useFilters["<b>useProductFilters</b>"]
        usePages["<b>useProductPages</b>"]
    end

    subgraph api["API Layer"]
        productApi["<b>productApi</b>"]
    end

    listingVue --> productSearch
    listingVue --> productFilters
    listingVue --> productGrid
    listingVue --> builderBtn
    productGrid --> productTile
    productGrid --> pagination

    productSearch --> useSearch
    productFilters --> useFilters
    productGrid --> usePages

    useSearch --> productApi
    useFilters --> productApi
    usePages --> productApi

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff

    class listingVue page
    class productSearch,productFilters,productGrid,productTile,pagination,builderBtn component
    class useSearch,useFilters,usePages store
    class productApi api`;
}

registerView('page-product-listing', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Product Listing Page',
    description: 'Product browsing page with search, filters, grid display, and pagination.',
    keyInsights: [
        'ProductSearch and ProductFilters control query parameters',
        'useProductPages manages pagination state and caches results',
        'ProductGrid renders ProductTile components for each product',
        'ShowBuilderBtn links to the product builder for custom creations'
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-product-listing', {
        'useSearch': 'store-useProductSearch-code',
        'useFilters': 'store-useProductFilters-code',
        'productApi': 'api-productApi-code'
    });
}
