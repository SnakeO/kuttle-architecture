// ============================================================
// Product Detail Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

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

    detailVue --> productDetails
    detailVue --> productGallery
    productDetails --> sizeGuide
    productDetails --> infoHeading
    productDetails --> shareBtn

    productDetails -->|"add to cart"| useCart
    detailVue --> useUser

    useCart --> cartApi
    detailVue --> productApi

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
