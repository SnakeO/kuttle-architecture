import {
    generateSystemContextDiagram,
    generateContainerDiagram,
    generateWebApiComponentsDiagram,
    generateShoppingCheckoutDiagram,
    generateCodeDiagram
} from './diagrams.js';

// ============================================================
// View Configuration
// ============================================================
export const viewConfig = {
    'system-context': {
        level: 1,
        title: 'System Context',
        description: 'High-level view of the MugmeBro API system and its external dependencies.',
        generator: generateSystemContextDiagram,
        keyInsights: [
            'E-commerce platform for AI-generated custom products (mugs, prints)',
            'Guest users supported — converts to registered on checkout',
            'Products go through Build → Produce → Release pipeline',
            'All payments via Stripe Checkout (no stored cards)',
            'Printful handles fulfillment — no inventory management',
            'Real-time updates via Pusher WebSockets',
            'Search powered by Algolia with Laravel Scout',
            'Images stored on Cloudinary CDN',
            'OpenAI DALL-E generates product images',
            'Email marketing via MailerLite integration',
            'Redis for caching and job queues',
            'Laravel Horizon manages queue workers'
        ]
    },
    'containers': {
        level: 2,
        title: 'Container Diagram',
        description: 'Internal structure showing the Web API, databases, queues, and external services.',
        generator: generateContainerDiagram,
        keyInsights: [
            'Laravel 10 with PHP 8.2 — RESTful API with Sanctum auth',
            'MySQL primary database — all business entities',
            'Redis dual-purpose: cache layer + queue backend',
            'S3 for file uploads before Cloudinary processing',
            'Laravel Horizon dashboard for queue monitoring',
            'Pusher for real-time product generation updates',
            'Queue workers handle: image generation, order fulfillment, emails',
            'Database migrations versioned in repository'
        ]
    },
    'web-api-components': {
        level: 3,
        title: 'Web API Components',
        description: 'Subsystems within the Web API container. Click on implemented components to drill deeper.',
        generator: generateWebApiComponentsDiagram,
        keyInsights: [
            'Shopping & Checkout: Cart → Stripe → Order flow',
            'Product Creation: Build (customize) → Produce (generate) → Release (publish)',
            'User Management: Guest conversion, profile management, auth',
            'Orders & Fulfillment: Printful integration, tracking, cancellations',
            'Image Processing: OpenAI DALL-E, ClipDrop upscale, Cloudinary CDN',
            'Search: Algolia indexes products via Scout',
            'Email: MJML templates, MailerLite for marketing',
            'Broadcasting: Pusher events for real-time UI updates'
        ]
    },
    'shopping-checkout': {
        level: 3,
        title: 'Shopping & Checkout',
        description: 'Cart management, payment processing, and checkout flow components.',
        generator: generateShoppingCheckoutDiagram,
        keyInsights: [
            'Cart persists across sessions via user_id or session token',
            'CartItem references BuiltVariant (specific product configuration)',
            'Coupons support: percentage, fixed amount, free shipping',
            'Stripe Checkout Session — redirect-based payment flow',
            'Printful API provides real-time shipping rates',
            'Order created in Draft status before payment',
            'Successful payment triggers FinishWorkingOnOrderJob',
            'Cart costs: subtotal, discount, shipping, shipping_discount, total'
        ],
        erDiagram: `erDiagram
    Cart ||--o{ CartItem : contains
    Cart ||--o| Checkout : has
    Cart }o--|| User : belongs_to
    CartItem }o--|| BuiltVariant : references
    Cart ||--o{ AppliedCoupon : has
    AppliedCoupon }o--|| Coupon : uses
    Checkout ||--o| Order : creates

    Cart {
        uuid uuid PK
        user_id int FK
        status enum
        shipping_address json
        cost_subtotal decimal
        cost_discount decimal
        cost_shipping decimal
        cost_total decimal
    }
    CartItem {
        id int PK
        cart_id int FK
        built_variant_id int FK
        quantity int
        retail_price decimal
    }
    Coupon {
        id int PK
        code string UK
        type enum
        discount_value decimal
        is_active bool
    }`,
        erTitle: 'Shopping & Checkout Data Model',
        sequences: [
            {
                title: 'Add Item to Cart',
                description: 'User adds a product variant to their shopping cart',
                diagram: `sequenceDiagram
    participant U as User
    participant C as CartItemController
    participant S as CartItemService
    participant DB as Database

    U->>C: POST /cart/{cart}/items
    C->>S: addCartItemFromBuiltVariant()
    S->>DB: Check variant availability
    S->>DB: Create/Update CartItem
    S-->>C: CartItem
    C-->>U: CartResource`
            },
            {
                title: 'Checkout Flow',
                description: 'User proceeds to payment via Stripe',
                diagram: `sequenceDiagram
    participant U as User
    participant C as CartController
    participant CS as CartService
    participant SS as StripeService
    participant St as Stripe

    U->>C: GET /cart/{cart}/checkout-url
    C->>CS: beginCheckoutSession()
    CS->>CS: validateItems()
    CS->>CS: calculateTotals()
    CS->>SS: createCheckoutSessionForCart()
    SS->>St: Create Checkout Session
    St-->>SS: Session with URL
    SS-->>CS: Session
    CS-->>C: Redirect URL
    C-->>U: { checkout_url }`
            },
            {
                title: 'Apply Coupon',
                description: 'User applies a discount code to their cart',
                diagram: `sequenceDiagram
    participant U as User
    participant C as CartCouponController
    participant CS as CouponService
    participant DB as Database

    U->>C: POST /cart/{cart}/coupons
    C->>CS: applyCouponToCart()
    CS->>DB: Find Coupon by code
    CS->>CS: validateCoupon()
    CS->>CS: calculateDiscount()
    CS->>DB: Create AppliedCoupon
    CS-->>C: AppliedCoupon
    C-->>U: CartResource`
            }
        ]
    },
    'cart-service-code': {
        level: 4,
        title: 'CartService Class',
        description: 'Core cart business logic including totals calculation, checkout sessions, and payment callbacks.',
        generator: () => generateCodeDiagram('cart-service'),
        keyInsights: [
            'Orchestrates cart operations across multiple services',
            'getCartTotal() calculates final price with all discounts',
            'beginCheckoutSession() validates items, creates Stripe session',
            'Uses PrintfulCheckoutService for shipping rate lookups',
            'Payment callbacks: onCartPaymentSuccess/Failed/Cancelled',
            'Dispatches FinishWorkingOnOrderJob on successful payment'
        ]
    },
    'stripe-service-code': {
        level: 4,
        title: 'StripeService Class',
        description: 'Stripe payment integration for checkout sessions, refunds, and webhook handling.',
        generator: () => generateCodeDiagram('stripe-service'),
        keyInsights: [
            'Uses Stripe Checkout Sessions (redirect flow)',
            'Line items include products + shipping as separate items',
            'Discounts applied via single "Cart with Discounts" line item',
            'Metadata stores cart_id for webhook correlation',
            'Refunds via payment_intent from checkout response',
            'Minimum charge: 50 cents (Stripe requirement)'
        ]
    },
    'coupon-service-code': {
        level: 4,
        title: 'CouponService Class',
        description: 'Coupon validation, application, and discount calculation.',
        generator: () => generateCodeDiagram('coupon-service'),
        keyInsights: [
            'Validates coupon: active, not expired, usage limits',
            'Supports percentage and fixed-amount discounts',
            'Separate shipping discount calculation',
            'checkAppliedCoupons() re-validates on checkout',
            'AppliedCoupon stores calculated discount amount',
            'Uses Laravel app() container for CartService (circular dep)'
        ]
    }
};

// ============================================================
// Navigation Hierarchy
// ============================================================
export const navigationHierarchy = {
    'system-context': null,
    'containers': 'system-context',
    'web-api-components': 'containers',
    'shopping-checkout': 'web-api-components',
    'cart-service-code': 'shopping-checkout',
    'stripe-service-code': 'shopping-checkout',
    'coupon-service-code': 'shopping-checkout'
};

// ============================================================
// Clickable Nodes Mapping
// Node-to-view mapping for click navigation (replaces unreliable Mermaid click callbacks)
// ============================================================
export const clickableNodes = {
    'system-context': {
        'api': 'containers'
    },
    'containers': {
        'api': 'web-api-components'
    },
    'web-api-components': {
        'shopping': 'shopping-checkout'
    },
    'shopping-checkout': {
        'cartSvc': 'cart-service-code',
        'stripeSvc': 'stripe-service-code',
        'couponSvc': 'coupon-service-code'
    }
};
