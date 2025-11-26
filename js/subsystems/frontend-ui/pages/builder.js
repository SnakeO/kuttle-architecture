// ============================================================
// Product Builder Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

const data = {
    pageName: 'Product Builder Page',
    filePath: 'pages/view/leggings/builder/index.vue',
    components: [
        { id: 'product-builder', name: 'ProductBuilder', description: 'Main builder interface', filePath: 'src/components/product/build/ProductBuilder.vue' },
        { id: 'skin-picker', name: 'SkinPicker', description: 'Skin tone selection', filePath: 'src/components/product/build/skin-picker/SkinPicker.vue' },
        { id: 'word-tag', name: 'WordTag', description: 'Tag selection chips', filePath: 'src/components/ui/word-tag/WordTag.vue' },
        { id: 'countdown-timer', name: 'CountdownTimer', description: 'Generation countdown', filePath: 'src/components/product/build/countdown/CountdownTimer.vue' },
        { id: 'user-product-picker', name: 'UserProductPickerGrid', description: 'User\'s products', filePath: 'src/components/product/build/user-product-picker/UserProductPickerGrid.vue' }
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
        skinPicker["<b>SkinPicker</b><br/><small>Skin Tone</small>"]
        wordTag["<b>WordTag</b><br/><small>Tag Chips</small>"]
        countdown["<b>CountdownTimer</b><br/><small>Generation Timer</small>"]
        userPicker["<b>UserProductPickerGrid</b><br/><small>User Products</small>"]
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
    productBuilder -->|"child"| skinPicker
    productBuilder -->|"child"| wordTag
    productBuilder -->|"child"| countdown
    productBuilder -->|"child"| userPicker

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
    class productBuilder,skinPicker,wordTag,countdown,userPicker component
    class useBuilder,useLogo store
    class buildApi api
    class pusher external`;
}

registerView('page-builder', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Product Builder Page',
    description: 'AI-powered product creation interface with tag selection, skin picker, and real-time generation updates.',
    keyInsights: [
        'ProductBuilder orchestrates the creation flow',
        'WordTag components allow users to select style tags',
        'SkinPicker provides skin tone customization',
        'useBuilder store manages generation state via buildApi',
        'Pusher WebSocket delivers real-time generation progress'
    ],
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
            title: 'Select Skin Tone',
            description: 'User customizes product with skin tone selection',
            diagram: `sequenceDiagram
    participant U as User
    participant SP as SkinPicker
    participant PB as ProductBuilder
    participant S as useBuilder

    U->>SP: Select skin tone
    SP->>PB: emit skin-selected(skinId)
    PB->>S: setSkinTone(skinId)
    S-->>PB: Update preview
    PB-->>U: Show updated mockup`
        },
        {
            title: 'View Previous Products',
            description: 'User views and selects from previously generated products',
            diagram: `sequenceDiagram
    participant U as User
    participant UPP as UserProductPickerGrid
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
    UPP-->>U: Show selected product`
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
