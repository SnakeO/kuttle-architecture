// ============================================================
// Product Builder Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'generation-flow': {
        label: 'Generation Flow',
        nodes: ['productBuilder', 'wordTag', 'useBuilder', 'buildApi'],
        edges: ['productBuilder->useBuilder', 'useBuilder->buildApi']
    },
    'realtime-flow': {
        label: 'Real-time Updates',
        nodes: ['useBuilder', 'pusher', 'countdown'],
        edges: ['useBuilder->pusher']
    },
    'product-selection': {
        label: 'Product Selection',
        nodes: ['userPicker', 'productGallery', 'useBuilder'],
        edges: ['userPicker->useBuilder', 'userPicker->productGallery']
    }
};

const data = {
    pageName: 'Product Builder Page',
    filePath: 'pages/view/leggings/builder/index.vue',
    components: [
        { id: 'product-builder', name: 'ProductBuilder', description: 'Main builder interface', filePath: 'src/components/product/build/ProductBuilder.vue' },
        { id: 'word-tag', name: 'WordTag', description: 'Tag selection chips', filePath: 'src/components/ui/word-tag/WordTag.vue' },
        { id: 'countdown-timer', name: 'CountdownTimer', description: 'Generation countdown', filePath: 'src/components/product/build/countdown/CountdownTimer.vue' },
        { id: 'user-product-picker', name: 'UserProductPickerGrid', description: 'User\'s products', filePath: 'src/components/product/build/user-product-picker/UserProductPickerGrid.vue' },
        { id: 'product-gallery', name: 'ProductGallery', description: 'Shows mockups when product selected', filePath: 'src/components/product/ProductGallery.vue' }
    ],
    stores: [
        { id: 'use-builder', name: 'useBuilder', description: 'Builder state & generation' },
        { id: 'use-logo', name: 'useLogo', description: 'Logo management' }
    ],
    apis: [
        { id: 'build-api', name: 'buildApi', description: 'Product generation' }
    ],
    realtime: [
        { id: 'pusher', name: 'Pusher WebSocket', description: 'Generation progress updates' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Product Builder Page"]
        builderVue["<b>pages/view/leggings/builder/index.vue</b><br/><small>AI Creation</small>"]
    end

    subgraph components["Vue Components"]
        productBuilder["<b>ProductBuilder</b><br/><small>Main Interface</small>"]
        wordTag["<b>WordTag</b><br/><small>Tag Chips</small>"]
        countdown["<b>CountdownTimer</b><br/><small>Generation Timer</small>"]
        userPicker["<b>UserProductPickerGrid</b><br/><small>User Products</small>"]
        productGallery["<b>ProductGallery</b><br/><small>Product Mockups</small>"]
    end

    subgraph stores["Pinia Stores"]
        useBuilder["<b>useBuilder</b>"]
        useLogo["<b>useLogo</b>"]
    end

    subgraph api["API Layer"]
        buildApi["<b>buildApi</b>"]
    end

    subgraph realtime["Real-time"]
        pusher["<b>Pusher WebSocket</b><br/><small>Generation Updates</small>"]
    end

    builderVue -->|"renders"| productBuilder
    productBuilder -->|"child"| wordTag
    productBuilder -->|"child"| countdown
    productBuilder -->|"child"| userPicker
    userPicker -->|"shows"| productGallery

    productBuilder -->|"manages state"| useBuilder
    productBuilder -->|"logo data"| useLogo

    useBuilder -->|"build()"| buildApi
    useBuilder -->|"listen"| pusher

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class builderVue page
    class productBuilder,wordTag,countdown,userPicker,productGallery component
    class useBuilder,useLogo store
    class buildApi api
    class pusher external`;
}

registerView('page-builder', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Product Builder Page',
    description: 'AI-powered product creation interface with tag selection, product picker, and real-time generation updates.',
    keyInsights: [
        'ProductBuilder orchestrates the creation flow',
        'WordTag components allow users to select style tags',
        'UserProductPickerGrid shows user\'s previous products',
        'ProductGallery displays mockups when a product is selected',
        'useBuilder store manages generation state via buildApi',
        'Pusher WebSocket delivers real-time generation progress'
    ],
    flows: flows,
    sequences: [
        {
            title: 'Generate Product',
            description: 'User creates AI-generated product design with selected tags',
            diagram: `sequenceDiagram
    participant U as User
    participant PB as ProductBuilder
    participant WT as WordTag
    participant S as useBuilder
    participant A as buildApi
    participant API as MugmeBro API
    participant P as Pusher

    U->>WT: Select style tags
    WT->>PB: emit tag-selected
    PB->>S: addTag(tagId)
    U->>PB: Click "Generate"
    PB->>S: createProduct()
    S->>A: build(tags)
    A->>API: POST /make-printful-product
    API-->>A: { productId, status: processing }
    A-->>S: Set loading state
    S-->>PB: Show CountdownTimer

    Note over API,P: DALL-E generates image async

    API->>P: Broadcast product.updated
    P-->>S: WebSocket event
    S->>S: updateProduct(data)
    S-->>PB: Hide countdown
    PB-->>U: Display generated product`
        },
        {
            title: 'View Previous Products',
            description: 'User views and selects from previously generated products',
            diagram: `sequenceDiagram
    participant U as User
    participant UPP as UserProductPickerGrid
    participant PG as ProductGallery
    participant S as useBuilder
    participant A as buildApi
    participant API as MugmeBro API

    U->>UPP: Open product picker
    UPP->>S: loadUserProducts()
    S->>A: GET /produced-products
    A->>API: Fetch user products
    API-->>A: Product list
    A-->>S: Store products
    S-->>UPP: Display grid
    U->>UPP: Select product
    UPP->>S: selectProduct(productId)
    S-->>UPP: Close picker
    UPP-->>PG: Show product mockups
    PG-->>U: Display gallery carousel`
        }
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-builder', {
        'useBuilder': 'store-useBuilder-code',
        'buildApi': 'api-buildApi-code'
    });
}
