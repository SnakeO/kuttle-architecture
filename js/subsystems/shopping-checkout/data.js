// ============================================================
// Shopping & Checkout Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        { id: 'cart-controller', name: 'CartController', type: 'controller', description: 'Cart CRUD, session management, shipping rates', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Checkout/Cart/CartController.php' },
        { id: 'cart-item-controller', name: 'CartItemController', type: 'controller', description: 'Add/update/remove cart items', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Checkout/Cart/CartItemController.php' },
        { id: 'checkout-controller', name: 'CheckoutController', type: 'controller', description: 'Checkout success/cancel handling', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Checkout/CheckoutController.php' },
        { id: 'cart-service', name: 'CartService', type: 'service', description: 'Cart business logic, totals, checkout sessions', technology: 'Laravel Service', filePath: 'app/Services/Checkout/Cart/CartService.php' },
        { id: 'stripe-service', name: 'StripeService', type: 'service', description: 'Stripe payment integration', technology: 'Laravel Service / Stripe SDK', filePath: 'app/Services/Checkout/StripeService.php' },
        { id: 'coupon-service', name: 'CouponService', type: 'service', description: 'Coupon validation and discount calculation', technology: 'Laravel Service', filePath: 'app/Services/Checkout/Cart/CouponService.php' },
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
    ],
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
