// ============================================================
// C4 Architecture Data
// ============================================================
export const C4_DATA = {
    metadata: {
        title: "MugmeBro E-Commerce API",
        version: "1.0.0",
        lastUpdated: "2024",
        technology: "Laravel 10 / PHP 8.2"
    },

    // Level 1: System Context
    systemContext: {
        id: 'system-context',
        level: 1,
        title: 'System Context',
        description: 'High-level view of the MugmeBro API system and its external dependencies.',
        nodes: [
            { id: 'customer', name: 'Customer', type: 'person', description: 'End user who creates custom products and makes purchases' },
            { id: 'admin', name: 'Administrator', type: 'person', description: 'System administrator managing products and orders' },
            { id: 'mugmebro-api', name: 'MugmeBro API', type: 'system', description: 'AI-powered custom product creation and e-commerce platform', technology: 'Laravel 10 / PHP 8.2' },
            { id: 'stripe', name: 'Stripe', type: 'external', description: 'Payment processing platform', technology: 'Stripe API' },
            { id: 'printful', name: 'Printful', type: 'external', description: 'Print-on-demand fulfillment service', technology: 'Printful API' },
            { id: 'openai', name: 'OpenAI', type: 'external', description: 'AI image generation and text processing', technology: 'OpenAI API (DALL-E, GPT)' },
            { id: 'cloudinary', name: 'Cloudinary', type: 'external', description: 'Image storage and CDN delivery', technology: 'Cloudinary API' },
            { id: 'algolia', name: 'Algolia', type: 'external', description: 'Full-text search and indexing', technology: 'Algolia API' },
            { id: 'pusher', name: 'Pusher', type: 'external', description: 'Real-time WebSocket broadcasting', technology: 'Pusher Channels' },
            { id: 'mailerlite', name: 'MailerLite', type: 'external', description: 'Email marketing and newsletters', technology: 'MailerLite API' }
        ],
        relationships: [
            { from: 'customer', to: 'mugmebro-api', label: 'Creates products, shops, checks out' },
            { from: 'admin', to: 'mugmebro-api', label: 'Manages system' },
            { from: 'mugmebro-api', to: 'stripe', label: 'Processes payments' },
            { from: 'mugmebro-api', to: 'printful', label: 'Fulfills orders' },
            { from: 'mugmebro-api', to: 'openai', label: 'Generates AI content' },
            { from: 'mugmebro-api', to: 'cloudinary', label: 'Stores images' },
            { from: 'mugmebro-api', to: 'algolia', label: 'Indexes products' },
            { from: 'mugmebro-api', to: 'pusher', label: 'Broadcasts events' },
            { from: 'mugmebro-api', to: 'mailerlite', label: 'Sends emails' }
        ]
    },

    // Level 2: Container
    containers: {
        id: 'containers',
        level: 2,
        parentId: 'system-context',
        title: 'Container Diagram',
        description: 'Internal structure of the MugmeBro API showing major containers and their interactions.',
        nodes: [
            { id: 'web-api', name: 'Web API', type: 'container', description: 'RESTful API handling all HTTP requests', technology: 'Laravel / Sanctum Auth', drillable: true },
            { id: 'mysql', name: 'MySQL Database', type: 'database', description: 'Persistent data storage for users, products, orders', technology: 'MySQL 8.0' },
            { id: 'redis', name: 'Redis', type: 'database', description: 'Caching, sessions, and queue backend', technology: 'Redis 7' },
            { id: 'queue-worker', name: 'Queue Worker', type: 'queue', description: 'Background job processing', technology: 'Laravel Horizon' },
            { id: 's3', name: 'S3 Storage', type: 'external', description: 'Product images and assets', technology: 'AWS S3' },
            { id: 'pusher-container', name: 'Pusher', type: 'external', description: 'Real-time event broadcasting', technology: 'WebSocket' }
        ],
        relationships: [
            { from: 'web-api', to: 'mysql', label: 'Reads/writes data', technology: 'Eloquent ORM' },
            { from: 'web-api', to: 'redis', label: 'Caches responses, sessions', technology: 'Redis Protocol' },
            { from: 'web-api', to: 'queue-worker', label: 'Dispatches jobs', technology: 'Redis Queue' },
            { from: 'web-api', to: 's3', label: 'Stores images', technology: 'S3 SDK' },
            { from: 'web-api', to: 'pusher-container', label: 'Broadcasts events', technology: 'Pusher SDK' },
            { from: 'queue-worker', to: 'mysql', label: 'Processes async tasks' }
        ]
    },

    // Level 3: Components (per subsystem)
    components: {
        'web-api': {
            id: 'web-api-components',
            level: 3,
            parentId: 'containers',
            title: 'Web API Components',
            description: 'Subsystems within the Web API container.',
            subsystems: [
                {
                    id: 'shopping-checkout',
                    name: 'Shopping & Checkout',
                    description: 'Cart management, payment processing, and order creation',
                    implemented: true,
                    nodes: [
                        { id: 'cart-controller', name: 'CartController', type: 'controller', description: 'Cart CRUD, session management, shipping rates', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Checkout/Cart/CartController.php' },
                        { id: 'cart-item-controller', name: 'CartItemController', type: 'controller', description: 'Add/update/remove cart items', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Checkout/Cart/CartItemController.php' },
                        { id: 'checkout-controller', name: 'CheckoutController', type: 'controller', description: 'Checkout success/cancel handling', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Checkout/CheckoutController.php' },
                        { id: 'cart-service', name: 'CartService', type: 'service', description: 'Cart business logic, totals, checkout sessions', technology: 'Laravel Service', filePath: 'app/Services/Checkout/Cart/CartService.php', drillable: true },
                        { id: 'stripe-service', name: 'StripeService', type: 'service', description: 'Stripe payment integration', technology: 'Laravel Service / Stripe SDK', filePath: 'app/Services/Checkout/StripeService.php', drillable: true },
                        { id: 'coupon-service', name: 'CouponService', type: 'service', description: 'Coupon validation and discount calculation', technology: 'Laravel Service', filePath: 'app/Services/Checkout/Cart/CouponService.php', drillable: true },
                        { id: 'printful-checkout-service', name: 'PrintfulCheckoutService', type: 'service', description: 'Shipping rate calculation via Printful', technology: 'Laravel Service', filePath: 'app/Services/Checkout/PrintfulCheckoutService.php' },
                        { id: 'cart-model', name: 'Cart', type: 'model', description: 'Shopping cart with address, costs, status', technology: 'Eloquent Model', filePath: 'app/Models/Checkout/Cart/Cart.php' },
                        { id: 'cart-item-model', name: 'CartItem', type: 'model', description: 'Line items with variant references', technology: 'Eloquent Model', filePath: 'app/Models/Checkout/Cart/CartItem.php' },
                        { id: 'stripe-external', name: 'Stripe API', type: 'external', description: 'Payment processing', technology: 'Stripe SDK' },
                        { id: 'printful-external', name: 'Printful API', type: 'external', description: 'Shipping rates', technology: 'REST API' }
                    ],
                    relationships: [
                        { from: 'cart-controller', to: 'cart-service', label: 'Uses' },
                        { from: 'cart-item-controller', to: 'cart-service', label: 'Uses' },
                        { from: 'cart-service', to: 'stripe-service', label: 'Creates checkout' },
                        { from: 'cart-service', to: 'coupon-service', label: 'Validates coupons' },
                        { from: 'cart-service', to: 'printful-checkout-service', label: 'Gets shipping rates' },
                        { from: 'cart-service', to: 'cart-model', label: 'Manages' },
                        { from: 'stripe-service', to: 'stripe-external', label: 'API calls' },
                        { from: 'printful-checkout-service', to: 'printful-external', label: 'API calls' }
                    ]
                },
                { id: 'user-management', name: 'User Management', description: 'Authentication, authorization, profiles', implemented: false },
                { id: 'product-creation', name: 'Product Creation', description: 'Build → Produce → Release pipeline', implemented: false },
                { id: 'orders', name: 'Orders & Fulfillment', description: 'Order lifecycle, Printful orders', implemented: false },
                { id: 'image-processing', name: 'Image Processing', description: 'AI generation, upscaling, storage', implemented: false },
                { id: 'search', name: 'Search & Discovery', description: 'Algolia product search', implemented: false },
                { id: 'broadcasting', name: 'Real-Time Broadcasting', description: 'Pusher event broadcasting', implemented: false },
                { id: 'jobs', name: 'Async Job Processing', description: 'Queue workers, scheduled tasks', implemented: false },
                { id: 'email', name: 'Email & Notifications', description: 'MJML templates, MailerLite', implemented: false }
            ]
        }
    },

    // Level 4: Code (per service)
    code: {
        'cart-service': {
            id: 'cart-service-code',
            level: 4,
            parentId: 'shopping-checkout',
            title: 'CartService Class',
            description: 'Core cart business logic including totals calculation, checkout sessions, and payment callbacks.',
            filePath: 'app/Services/Checkout/Cart/CartService.php',
            className: 'CartService',
            dependencies: ['StripeService', 'PrintfulCheckoutService', 'OrderService', 'MailSenderService', 'ProducedProductSalesService', 'CouponService'],
            methods: [
                { name: 'getShippingRatesForCart', params: 'Cart $cart', returns: '?array', description: 'Get available shipping rates from Printful' },
                { name: 'getCartSubtotal', params: 'Cart $cart', returns: 'float', description: 'Calculate sum of all item totals' },
                { name: 'calculateCartDiscounts', params: 'Cart $cart', returns: 'void', description: 'Validate and apply coupon discounts' },
                { name: 'getCartTotal', params: 'Cart $cart', returns: '?float', description: 'Calculate final total (subtotal + shipping - discounts)' },
                { name: 'beginCheckoutSession', params: 'Cart $cart', returns: 'string', description: 'Create Stripe checkout session, return redirect URL' },
                { name: 'onCartPaymentSuccess', params: 'Cart $cart, array $checkoutResponse', returns: 'void', description: 'Handle successful payment webhook' },
                { name: 'onCartPaymentFailed', params: 'Cart $cart, array $checkoutResponse', returns: 'void', description: 'Handle failed payment webhook' },
                { name: 'onCartPaymentCancelled', params: 'Cart $cart, array $checkoutResponse', returns: 'void', description: 'Handle cancelled payment webhook' }
            ]
        },
        'stripe-service': {
            id: 'stripe-service-code',
            level: 4,
            parentId: 'shopping-checkout',
            title: 'StripeService Class',
            description: 'Stripe payment integration for checkout sessions, refunds, and webhook handling.',
            filePath: 'app/Services/Checkout/StripeService.php',
            className: 'StripeService',
            dependencies: ['StripeClient'],
            methods: [
                { name: 'createCheckoutSessionForCart', params: 'Cart $cart', returns: '?Session', description: 'Create Stripe checkout session with line items' },
                { name: 'refundPaymentForOrder', params: 'Order $order', returns: 'bool', description: 'Process full refund for an order' },
                { name: 'getCheckoutSessionResult', params: 'string $sessionId', returns: 'array', description: 'Retrieve checkout session details' },
                { name: 'getCustomerEmailForCheckout', params: 'Checkout $checkout', returns: '?string', description: 'Extract customer email from checkout response' }
            ]
        },
        'coupon-service': {
            id: 'coupon-service-code',
            level: 4,
            parentId: 'shopping-checkout',
            title: 'CouponService Class',
            description: 'Coupon validation, application, and discount calculation.',
            filePath: 'app/Services/Checkout/Cart/CouponService.php',
            className: 'CouponService',
            dependencies: ['CartService'],
            methods: [
                { name: 'checkAppliedCoupons', params: 'Cart $cart', returns: 'void', description: 'Re-validate applied coupons, remove invalid ones' },
                { name: 'applyCouponToCart', params: 'string $code, Cart $cart', returns: 'AppliedCoupon', description: 'Validate and apply a coupon code' },
                { name: 'removeCouponFromCart', params: 'string $code, Cart $cart', returns: 'void', description: 'Remove a coupon from the cart' },
                { name: 'calculateDiscount', params: 'Coupon $coupon, Cart $cart', returns: 'float', description: 'Calculate discount amount (fixed or percentage)' },
                { name: 'calculateShippingDiscount', params: 'Coupon $coupon, Cart $cart', returns: 'float', description: 'Calculate shipping discount amount' }
            ]
        }
    },

    // Node details for detail panel
    nodeDetails: {
        'cart-controller': {
            title: 'CartController',
            type: 'Controller',
            description: 'Handles HTTP requests for cart operations including session management, cart updates, shipping countries and rates.',
            technology: 'Laravel Controller',
            filePath: 'app/Http/Controllers/Checkout/Cart/CartController.php',
            endpoints: [
                'GET /api/v1/carts/session - Get current user cart',
                'GET /api/v1/carts/{cart} - Get specific cart',
                'PATCH /api/v1/carts/{cart} - Update cart (address, shipping)',
                'GET /api/v1/cart/countries - List shipping countries',
                'GET /api/v1/carts/{cart}/shipping-rates - Get shipping rates',
                'GET /api/v1/carts/{cart}/checkout-url - Get Stripe checkout URL'
            ]
        },
        'cart-service': {
            title: 'CartService',
            type: 'Service',
            description: 'Core cart business logic orchestrating totals calculation, coupon validation, shipping rates, and Stripe checkout session creation.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Checkout/Cart/CartService.php',
            dependencies: ['StripeService', 'PrintfulCheckoutService', 'OrderService', 'CouponService', 'ProducedProductSalesService']
        },
        'stripe-service': {
            title: 'StripeService',
            type: 'Service',
            description: 'Stripe API integration for payment processing, checkout sessions, and refunds.',
            technology: 'Laravel Service / Stripe SDK',
            filePath: 'app/Services/Checkout/StripeService.php',
            dependencies: ['StripeClient']
        },
        'coupon-service': {
            title: 'CouponService',
            type: 'Service',
            description: 'Handles coupon validation, application, and discount calculations for both cart totals and shipping.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Checkout/Cart/CouponService.php',
            dependencies: ['CartService (via app())']
        }
    }
};
