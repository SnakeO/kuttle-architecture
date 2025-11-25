// ============================================================
// Admin Pages - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

const data = {
    pageName: 'Admin Pages',
    files: [
        'pages/admin/released/index.vue',
        'pages/admin/unreleased/index.vue'
    ],
    components: [
        { id: 'product-grid', name: 'ProductGrid', description: 'Product listing grid', filePath: 'src/components/product/grid/ProductGrid.vue' },
        { id: 'product-tile', name: 'ProductTile', description: 'Product card with admin actions', filePath: 'src/components/product/grid/tile/ProductTile.vue' },
        { id: 'sell-product-btn', name: 'SellProductBtn', description: 'Release product action', filePath: 'src/components/product/grid/tile/btn/SellProductBtn.vue' },
        { id: 'delete-product-btn', name: 'DeleteProductBtn', description: 'Delete product action', filePath: 'src/components/product/grid/tile/btn/DeleteProductBtn.vue' }
    ],
    stores: [
        { id: 'use-user', name: 'useUser', description: 'Admin permission check' }
    ],
    apis: [
        { id: 'product-api', name: 'productApi', description: 'Admin product operations' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph pages["Admin Pages"]
        releasedVue["<b>admin/released/index.vue</b><br/><small>Published Products</small>"]
        unreleasedVue["<b>admin/unreleased/index.vue</b><br/><small>Pending Products</small>"]
    end

    subgraph components["Vue Components"]
        productGrid["<b>ProductGrid</b><br/><small>Admin Grid</small>"]
        productTile["<b>ProductTile</b><br/><small>Product Card</small>"]
        sellBtn["<b>SellProductBtn</b><br/><small>Release Action</small>"]
        deleteBtn["<b>DeleteProductBtn</b><br/><small>Delete Action</small>"]
    end

    subgraph stores["Pinia Stores"]
        useUser["<b>useUser</b><br/><small>Admin Check</small>"]
    end

    subgraph api["API Layer"]
        productApi["<b>productApi</b>"]
    end

    releasedVue --> productGrid
    unreleasedVue --> productGrid
    productGrid --> productTile
    productTile --> sellBtn
    productTile --> deleteBtn

    releasedVue --> useUser
    unreleasedVue --> useUser
    sellBtn --> productApi
    deleteBtn --> productApi

    classDef page fill:#f97316,stroke:#ea580c,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff

    class releasedVue,unreleasedVue page
    class productGrid,productTile,sellBtn,deleteBtn component
    class useUser store
    class productApi api`;
}

registerView('page-admin', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Admin Pages',
    description: 'Admin product management for released and unreleased products.',
    keyInsights: [
        'Two pages: Released (published) and Unreleased (pending)',
        'Uses same ProductGrid but with admin-specific actions',
        'SellProductBtn releases pending products to public',
        'DeleteProductBtn removes products from the system',
        'Requires admin role (checked via useUser store)'
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-admin', {
        'useUser': 'store-useUser-code',
        'productApi': 'api-productApi-code'
    });
}
