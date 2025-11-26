// ============================================================
// Cart & Checkout Page - Component Architecture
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
        label: 'Cart Operations',
        nodes: ['cartItem', 'cartSummary', 'couponEntry', 'useCart', 'cartApi'],
        edges: ['cartItem->useCart', 'cartSummary->useCart', 'couponEntry->useCart', 'useCart->cartApi']
    },
    'shipping-flow': {
        label: 'Shipping Flow',
        nodes: ['shippingInfo', 'shippingRates', 'useCart', 'useUser', 'cartApi'],
        edges: ['shippingInfo->useCart', 'shippingInfo->useUser', 'shippingRates->useCart', 'useCart->cartApi']
    },
    'checkout-flow': {
        label: 'Checkout Flow',
        nodes: ['cartVue', 'useCart', 'cartApi', 'stripe'],
        edges: ['useCart->cartApi', 'cartApi->stripe']
    }
};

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

    cartVue -->|"renders"| cartItem
    cartVue -->|"renders"| cartSummary
    cartVue -->|"renders"| couponEntry
    cartVue -->|"renders"| shippingInfo
    cartVue -->|"renders"| shippingRates

    cartItem -->|"update qty"| useCart
    cartSummary -->|"totals"| useCart
    couponEntry -->|"apply code"| useCart
    shippingInfo -->|"address"| useCart
    shippingInfo -->|"user data"| useUser
    shippingRates -->|"select rate"| useCart

    useCart -->|"cart ops"| cartApi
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
    flows: flows,
    sequences: [
        {
            title: 'Update Cart Item',
            description: 'User updates quantity or removes item from cart',
            diagram: `sequenceDiagram
    participant U as User
    participant CI as CartItem
    participant S as useCart
    participant A as cartApi
    participant API as MugmeBro API

    U->>CI: Change quantity
    CI->>S: updateQuantity(itemId, qty)
    S->>A: PUT /carts/{uuid}/items/{id}
    A->>API: Update item
    API-->>A: Updated cart
    A-->>S: Store cart data
    S-->>CI: Update display
    CI-->>U: Show new totals`
        },
        {
            title: 'Apply Coupon',
            description: 'User applies a promotional coupon code',
            diagram: `sequenceDiagram
    participant U as User
    participant CE as CouponEntry
    participant S as useCart
    participant A as cartApi
    participant API as MugmeBro API

    U->>CE: Enter coupon code
    CE->>S: applyCoupon(code)
    S->>A: POST /carts/{uuid}/coupons
    A->>API: Validate & apply
    alt Valid coupon
        API-->>A: Discount applied
        A-->>S: Update cart totals
        S-->>CE: Show success
        CE-->>U: Display discount
    else Invalid coupon
        API-->>A: Error response
        A-->>S: Set error
        S-->>CE: Show error
        CE-->>U: Display error message
    end`
        },
        {
            title: 'Calculate Shipping',
            description: 'User enters address and selects shipping rate',
            diagram: `sequenceDiagram
    participant U as User
    participant SI as ShippingInfo
    participant SR as ShippingRates
    participant S as useCart
    participant A as cartApi
    participant API as MugmeBro API

    U->>SI: Enter shipping address
    SI->>S: setShippingAddress(address)
    S->>A: PUT /carts/{uuid}
    A->>API: Update cart address
    API-->>A: Fetch rates from Printful
    API-->>A: Shipping options
    A-->>S: Store rates
    S-->>SR: Display rates
    U->>SR: Select rate
    SR->>S: selectShippingRate(rateId)
    S->>A: PUT /carts/{uuid}
    A->>API: Save selected rate
    API-->>S: Updated cart
    S-->>SR: Update totals
    SR-->>U: Show final price`
        },
        {
            title: 'Checkout with Stripe',
            description: 'User completes checkout and pays via Stripe',
            diagram: `sequenceDiagram
    participant U as User
    participant C as Cart
    participant S as useCart
    participant A as cartApi
    participant API as MugmeBro API
    participant ST as Stripe

    U->>C: Click "Checkout"
    C->>S: checkout()
    S->>A: GET /carts/{uuid}/checkout-url
    A->>API: Create checkout session
    API->>ST: Create Stripe session
    ST-->>API: Session URL
    API-->>A: Checkout URL
    A-->>S: Store URL
    S-->>C: Redirect
    C->>ST: window.location = stripeUrl
    ST-->>U: Stripe payment page

    Note over U,ST: User completes payment on Stripe

    ST->>API: Webhook: payment.success
    API->>API: Create Order
    ST-->>U: Redirect to success page`
        }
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
