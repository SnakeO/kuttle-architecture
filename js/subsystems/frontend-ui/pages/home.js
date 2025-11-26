// ============================================================
// Home Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    }
};

const data = {
    pageName: 'Home Page',
    filePath: 'pages/index.vue',
    components: [
        { id: 'front-page', name: 'FrontPage', description: 'Main landing content', filePath: 'src/components/website/child/pages/FrontPage.vue' },
        { id: 'banner', name: 'Banner', description: 'Top promotional banner', filePath: 'src/components/nav/Banner.vue' },
        { id: 'nav', name: 'Nav', description: 'Main navigation', filePath: 'src/components/nav/Nav.vue' },
        { id: 'product-grid', name: 'ProductGrid', description: 'Product listing grid', filePath: 'src/components/product/grid/ProductGrid.vue' },
        { id: 'product-tile', name: 'ProductTile', description: 'Individual product card', filePath: 'src/components/product/grid/tile/ProductTile.vue' }
    ],
    stores: [
        { id: 'use-product-search', name: 'useProductSearch', description: 'Search query state' },
        { id: 'use-product-filters', name: 'useProductFilters', description: 'Active filter state' },
        { id: 'use-banner', name: 'useBanner', description: 'Banner visibility state' }
    ],
    apis: [
        { id: 'product-api', name: 'productApi', description: 'Product data fetching' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Home Page"]
        homeVue["<b>pages/index.vue</b><br/><small>Entry Point</small>"]
    end

    subgraph components["Vue Components"]
        frontPage["<b>FrontPage</b><br/><small>Landing Content</small>"]
        banner["<b>Banner</b><br/><small>Promo Banner</small>"]
        nav["<b>Nav</b><br/><small>Navigation</small>"]
        productGrid["<b>ProductGrid</b><br/><small>Product Listing</small>"]
        productTile["<b>ProductTile</b><br/><small>Product Card</small>"]
    end

    subgraph stores["Pinia Stores"]
        useSearch["<b>useProductSearch</b>"]
        useFilters["<b>useProductFilters</b>"]
        useBanner["<b>useBanner</b>"]
    end

    subgraph api["API Layer"]
        productApi["<b>productApi</b>"]
    end

    homeVue --> frontPage
    homeVue --> banner
    homeVue --> nav
    frontPage --> productGrid
    productGrid --> productTile

    productGrid --> useSearch
    productGrid --> useFilters
    banner --> useBanner

    useSearch --> productApi
    useFilters --> productApi

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff

    class homeVue page
    class frontPage,banner,nav,productGrid,productTile component
    class useSearch,useFilters,useBanner store
    class productApi api`;
}

registerView('page-home', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Home Page',
    description: 'Landing page architecture showing component composition, store dependencies, and API connections.',
    keyInsights: [
        'FrontPage component renders the main landing content',
        'ProductGrid handles product display with search and filter integration',
        'Banner component controlled by useBanner store',
        'Products fetched via productApi with useProductSearch/useProductFilters'
    ],
    flows: flows,
    generator: generateDiagram,
    data
});

// Register clickable nodes for C4 code drill-down
if (appConfig.showCodeLevel) {
    registerClickableNodes('page-home', {
        'useSearch': 'store-useProductSearch-code',
        'useFilters': 'store-useProductFilters-code',
        'productApi': 'api-productApi-code'
    });
}
