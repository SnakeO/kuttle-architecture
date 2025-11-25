// ============================================================
// Cart & Checkout Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

const data = {
    pageName: 'Cart & Checkout',
    filePath: 'src/components/checkout/cart/Cart.vue',
    components: [
        { id: 'cart', name: 'Cart', description: 'Main cart slide-over', filePath: 'src/components/checkout/cart/Cart.vue' },
        { id: 'cart-item', name: 'CartItem', description: 'Individual cart item', filePath: 'src/components/checkout/cart/CartItem.vue' },
        { id: 'cart-summary', name: 'CartSummary', description: 'Totals summary', filePath: 'src/components/checkout/cart/CartSummary.vue' },
        { id: 'coupon-entry', name: 'CouponEntry', description: 'Coupon code input', filePath: 'src/components/checkout/cart/coupon/CouponEntry.vue' },
        { id: 'shipping-info', name: 'ShippingInfo', description: 'Address form', filePath: 'src/components/checkout/shipping/ShippingInfo.vue' },
        { id: 'shipping-rates', name: 'ShippingRates', description: 'Rate selection', filePath: 'src/components/checkout/shipping/ShippingRates.vue' }
    ],
    stores: [
        { id: 'use-cart', name: 'useCart', description: 'Cart state & checkout' },
        { id: 'use-user', name: 'useUser', description: 'User session for addresses' }
    ],
    apis: [
        { id: 'cart-api', name: 'cartApi', description: 'Cart operations' }
    ],
    external: [
        { id: 'stripe', name: 'Stripe Checkout', description: 'Payment processing' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Cart & Checkout"]
        cartVue["<b>Cart.vue</b><br/><small>Slide-over</small>"]
    end

    subgraph components["Vue Components"]
        cartItem["<b>CartItem</b><br/><small>Line Item</small>"]
        cartSummary["<b>CartSummary</b><br/><small>Totals</small>"]
        couponEntry["<b>CouponEntry</b><br/><small>Promo Code</small>"]
        shippingInfo["<b>ShippingInfo</b><br/><small>Address Form</small>"]
        shippingRates["<b>ShippingRates</b><br/><small>Rate Selection</small>"]
    end

    subgraph stores["Pinia Stores"]
        useCart["<b>useCart</b>"]
        useUser["<b>useUser</b>"]
    end

    subgraph api["API Layer"]
        cartApi["<b>cartApi</b>"]
    end

    subgraph external["External"]
        stripe["<b>Stripe Checkout</b><br/><small>Payment</small>"]
    end

    cartVue --> cartItem
    cartVue --> cartSummary
    cartVue --> couponEntry
    cartVue --> shippingInfo
    cartVue --> shippingRates

    cartItem --> useCart
    cartSummary --> useCart
    couponEntry --> useCart
    shippingInfo --> useCart
    shippingInfo --> useUser
    shippingRates --> useCart

    useCart --> cartApi
    cartApi -->|"checkout"| stripe

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class cartVue page
    class cartItem,cartSummary,couponEntry,shippingInfo,shippingRates component
    class useCart,useUser store
    class cartApi api
    class stripe external`;
}

registerView('page-cart-checkout', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Cart & Checkout',
    description: 'Shopping cart slide-over with item management, coupons, shipping, and Stripe checkout.',
    keyInsights: [
        'Cart is a slide-over component, not a dedicated route',
        'CartItem manages quantity updates and removal',
        'CouponEntry validates and applies promo codes',
        'ShippingInfo collects address, ShippingRates shows options',
        'Checkout redirects to Stripe hosted checkout page'
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-cart-checkout', {
        'useCart': 'store-useCart-code',
        'useUser': 'store-useUser-code',
        'cartApi': 'api-cartApi-code'
    });
}
