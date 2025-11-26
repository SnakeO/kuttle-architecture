// ============================================================
// Product Detail Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'cart-flow': {
        label: 'Add to Cart Flow',
        nodes: ['productDetails', 'sizeGuide', 'useCart', 'cartApi'],
        edges: ['productDetails->sizeGuide', 'productDetails->useCart', 'useCart->cartApi']
    }
};

const data = {
    pageName: 'Product Detail Page',
    filePath: 'pages/view/leggings/[slug].vue',
    components: [
        { id: 'product-details', name: 'ProductDetails', description: 'Main product info', filePath: 'src/components/product/details/ProductDetails.vue' },
        { id: 'product-gallery', name: 'ProductGallery', description: 'Image carousel', filePath: 'src/components/product/ProductGallery.vue' },
        { id: 'size-guide', name: 'SizeGuide', description: 'Size selection help', filePath: 'src/components/product/details/size-guide/SizeGuide.vue' },
        { id: 'product-info-heading', name: 'ProductInfoHeading', description: 'Title & price', filePath: 'src/components/product/details/ProductInfoHeading.vue' },
        { id: 'share-btn', name: 'ShareBtn', description: 'Social sharing', filePath: 'src/components/product/details/ShareBtn.vue' }
    ],
    stores: [
        { id: 'use-cart', name: 'useCart', description: 'Cart operations' },
        { id: 'use-user', name: 'useUser', description: 'User session' }
    ],
    apis: [
        { id: 'product-api', name: 'productApi', description: 'Product details' },
        { id: 'cart-api', name: 'cartApi', description: 'Add to cart' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Product Detail Page"]
        detailVue["<b>pages/view/leggings/[slug].vue</b><br/><small>Dynamic Route</small>"]
    end

    subgraph components["Vue Components"]
        productDetails["<b>ProductDetails</b><br/><small>Main Info</small>"]
        productGallery["<b>ProductGallery</b><br/><small>Image Carousel</small>"]
        sizeGuide["<b>SizeGuide</b><br/><small>Size Selection</small>"]
        infoHeading["<b>ProductInfoHeading</b><br/><small>Title & Price</small>"]
        shareBtn["<b>ShareBtn</b><br/><small>Social Share</small>"]
    end

    subgraph stores["Pinia Stores"]
        useCart["<b>useCart</b>"]
        useUser["<b>useUser</b>"]
    end

    subgraph api["API Layer"]
        productApi["<b>productApi</b>"]
        cartApi["<b>cartApi</b>"]
    end

    detailVue -->|"renders"| productDetails
    detailVue -->|"renders"| productGallery
    productDetails -->|"child"| sizeGuide
    productDetails -->|"child"| infoHeading
    productDetails -->|"child"| shareBtn

    productDetails -->|"add to cart"| useCart
    detailVue -->|"auth check"| useUser

    useCart -->|"cart ops"| cartApi
    detailVue -->|"fetch product"| productApi

    classDef page fill:#14b8a6,stroke:#0d9488,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff

    class detailVue page
    class productDetails,productGallery,sizeGuide,infoHeading,shareBtn component
    class useCart,useUser store
    class productApi,cartApi api`;
}

registerView('page-product-detail', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Product Detail Page',
    description: 'Individual product view with gallery, sizing guide, and add-to-cart functionality.',
    keyInsights: [
        'Dynamic route [slug] loads product by URL slug',
        'ProductGallery displays images with carousel navigation',
        'SizeGuide helps users choose correct sizing',
        'Add to cart triggers useCart store which calls cartApi'
    ],
    flows: flows,
    sequences: [
        {
            title: 'Load Product',
            description: 'Page loads product details from API using URL slug',
            diagram: `sequenceDiagram
    participant R as Router
    participant P as [slug].vue
    participant A as productApi
    participant API as MugmeBro API

    R->>P: Navigate to /view/leggings/:slug
    P->>P: useAsyncData()
    P->>A: GET /products/:slug
    A->>API: Fetch product
    API-->>A: Product data
    A-->>P: Store product
    P->>P: Render components
    P-->>R: Page ready`
        },
        {
            title: 'Add to Cart',
            description: 'User selects size and adds product to cart',
            diagram: `sequenceDiagram
    participant U as User
    participant PD as ProductDetails
    participant SG as SizeGuide
    participant S as useCart
    participant A as cartApi
    participant API as MugmeBro API

    U->>SG: Select size
    SG->>PD: emit size-selected(size)
    PD->>PD: Enable add button
    U->>PD: Click "Add to Cart"
    PD->>S: addItem(product, variant)
    S->>A: POST /carts/{uuid}/items
    A->>API: Add item to cart
    API-->>A: Updated cart
    A-->>S: Store cart data
    S-->>PD: Show success
    PD-->>U: Open cart slide-over`
        },
        {
            title: 'Browse Gallery',
            description: 'User navigates through product images',
            diagram: `sequenceDiagram
    participant U as User
    participant PG as ProductGallery

    U->>PG: Click thumbnail
    PG->>PG: setActiveImage(index)
    PG-->>U: Show full-size image
    U->>PG: Swipe/arrow navigation
    PG->>PG: nextImage() / prevImage()
    PG-->>U: Animate transition`
        },
        {
            title: 'Share Product',
            description: 'User shares product on social media',
            diagram: `sequenceDiagram
    participant U as User
    participant SB as ShareBtn
    participant W as Web Share API

    U->>SB: Click share button
    SB->>SB: Build share data
    alt Native share supported
        SB->>W: navigator.share()
        W-->>U: Native share dialog
    else Fallback
        SB->>SB: Copy URL to clipboard
        SB-->>U: Show "Link copied" toast
    end`
        }
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-product-detail', {
        'useCart': 'store-useCart-code',
        'useUser': 'store-useUser-code',
        'cartApi': 'api-cartApi-code'
    });
}
