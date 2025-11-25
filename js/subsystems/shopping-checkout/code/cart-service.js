// ============================================================
// CartService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'CartService',
    filePath: 'app/Services/Checkout/Cart/CartService.php',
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
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    const deps = data.dependencies.map(d => {
        const depName = d.replace(/[^a-zA-Z]/g, '');
        return `    class ${depName} {
        <<dependency>>
    }
    ${data.className} --> ${depName}`;
    }).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
${deps}`;
}

registerView('cart-service-code', {
    level: 4,
    parentId: 'shopping-checkout',
    title: 'CartService Class',
    description: 'Core cart business logic including totals calculation, checkout sessions, and payment callbacks.',
    keyInsights: [
        'Orchestrates cart operations across multiple services',
        'getCartTotal() calculates final price with all discounts',
        'beginCheckoutSession() validates items, creates Stripe session',
        'Uses PrintfulCheckoutService for shipping rate lookups',
        'Payment callbacks: onCartPaymentSuccess/Failed/Cancelled',
        'Dispatches FinishWorkingOnOrderJob on successful payment'
    ],
    generator: generateDiagram,
    data
});
