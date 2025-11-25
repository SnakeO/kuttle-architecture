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

    builderVue --> productBuilder
    productBuilder --> skinPicker
    productBuilder --> wordTag
    productBuilder --> countdown
    productBuilder --> userPicker

    productBuilder --> useBuilder
    productBuilder --> useLogo

    useBuilder --> buildApi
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
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-builder', {
        'useBuilder': 'store-useBuilder-code',
        'buildApi': 'api-buildApi-code'
    });
}
