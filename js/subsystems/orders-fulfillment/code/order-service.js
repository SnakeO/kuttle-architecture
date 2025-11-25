// ============================================================
// OrderService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'OrderService',
    filePath: 'app/Services/Order/OrderService.php',
    dependencies: ['PrintfulOrderService', 'StripeService', 'OpenAI'],
    methods: [
        { name: 'createOrUpdateOrderForCart', params: 'Cart $cart', returns: 'Order', description: 'Create or sync Order with vendor order' },
        { name: 'canCancelOrder', params: 'Order $order', returns: 'bool', description: 'Check if order can be cancelled (Draft, Working, Confirmed)' },
        { name: 'addThankYouNoteToOrder', params: 'Order $order', returns: 'void', description: 'Generate AI-powered thank you note' },
        { name: 'getCustomerEmail', params: 'Order $order', returns: 'string', description: 'Retrieve email from user or Stripe checkout' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class PrintfulOrderService {
        <<dependency>>
        +createOrUpdateVendorOrderForCart()
        +confirmVendorOrder()
    }
    class OpenAI {
        <<external>>
        +chat()
    }
    ${data.className} --> PrintfulOrderService : delegates vendor ops
    ${data.className} --> OpenAI : thank you notes`;
}

registerView('order-service-code', {
    level: 4,
    parentId: 'orders-fulfillment',
    title: 'OrderService Class',
    description: 'Core order business logic with vendor order creation and AI-powered thank you notes.',
    keyInsights: [
        'Polymorphic vendor relationship via vendor_order morphTo',
        'addThankYouNoteToOrder() uses OpenAI Chat API',
        'Thank you note generated from product descriptions',
        'canCancelOrder() allows cancellation in Draft, Working, Confirmed',
        'getCustomerEmail() falls back to Stripe checkout data'
    ],
    generator: generateDiagram,
    data
});
