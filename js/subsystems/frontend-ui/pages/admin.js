// ============================================================
// Admin Pages - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'admin-actions': {
        label: 'Admin Actions',
        nodes: ['sellBtn', 'deleteBtn', 'productApi'],
        edges: ['sellBtn->productApi', 'deleteBtn->productApi']
    },
    'auth-flow': {
        label: 'Auth Check',
        nodes: ['releasedVue', 'unreleasedVue', 'useUser'],
        edges: ['releasedVue->useUser', 'unreleasedVue->useUser']
    }
};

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

    releasedVue -->|"renders"| productGrid
    unreleasedVue -->|"renders"| productGrid
    productGrid -->|"child"| productTile
    productTile -->|"action"| sellBtn
    productTile -->|"action"| deleteBtn

    releasedVue -->|"auth check"| useUser
    unreleasedVue -->|"auth check"| useUser
    sellBtn -->|"release"| productApi
    deleteBtn -->|"delete"| productApi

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
    flows: flows,
    sequences: [
        {
            title: 'Load Admin Products',
            description: 'Admin navigates to product management page',
            diagram: `sequenceDiagram
    participant A as Admin
    participant P as Admin Page
    participant S as useUser
    participant API as MugmeBro API

    A->>P: Navigate to /admin/released
    P->>S: checkRole('admin')
    alt Has admin role
        S-->>P: Authorized
        P->>API: GET /admin/products
        API-->>P: Product list
        P-->>A: Display ProductGrid
    else Not admin
        S-->>P: Unauthorized
        P-->>A: Redirect to home
    end`
        },
        {
            title: 'Release Product',
            description: 'Admin releases a pending product to the public store',
            diagram: `sequenceDiagram
    participant A as Admin
    participant PT as ProductTile
    participant SB as SellProductBtn
    participant API as productApi
    participant BE as MugmeBro API

    A->>PT: View unreleased product
    A->>SB: Click "Release"
    SB->>SB: Confirm dialog
    A->>SB: Confirm release
    SB->>API: POST /admin/products/:id/release
    API->>BE: Update product status
    BE-->>API: Success
    API-->>SB: Product released
    SB-->>PT: Update UI
    PT-->>A: Show "Released" badge

    Note over A,BE: Product now visible in public store`
        },
        {
            title: 'Delete Product',
            description: 'Admin removes a product from the system',
            diagram: `sequenceDiagram
    participant A as Admin
    participant PT as ProductTile
    participant DB as DeleteProductBtn
    participant API as productApi
    participant BE as MugmeBro API

    A->>PT: View product
    A->>DB: Click "Delete"
    DB->>DB: Confirm dialog
    A->>DB: Confirm deletion
    DB->>API: DELETE /admin/products/:id
    API->>BE: Soft delete product
    BE-->>API: Success
    API-->>DB: Product deleted
    DB-->>PT: Remove from grid
    PT-->>A: Show success toast`
        }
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
