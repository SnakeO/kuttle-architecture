// ============================================================
// StripeService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'StripeService',
    filePath: 'app/Services/Checkout/StripeService.php',
    dependencies: ['StripeClient'],
    methods: [
        { name: 'createCheckoutSessionForCart', params: 'Cart $cart', returns: '?Session', description: 'Create Stripe checkout session with line items' },
        { name: 'refundPaymentForOrder', params: 'Order $order', returns: 'bool', description: 'Process full refund for an order' },
        { name: 'getCheckoutSessionResult', params: 'string $sessionId', returns: 'array', description: 'Retrieve checkout session details' },
        { name: 'getCustomerEmailForCheckout', params: 'Checkout $checkout', returns: '?string', description: 'Extract customer email from checkout response' }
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

registerView('stripe-service-code', {
    level: 4,
    parentId: 'shopping-checkout',
    title: 'StripeService Class',
    description: 'Stripe payment integration for checkout sessions, refunds, and webhook handling.',
    keyInsights: [
        'Uses Stripe Checkout Sessions (redirect flow)',
        'Line items include products + shipping as separate items',
        'Discounts applied via single "Cart with Discounts" line item',
        'Metadata stores cart_id for webhook correlation',
        'Refunds via payment_intent from checkout response',
        'Minimum charge: 50 cents (Stripe requirement)'
    ],
    generator: generateDiagram,
    data
});
