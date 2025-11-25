// ============================================================
// PrintfulOrderService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'PrintfulOrderService',
    filePath: 'app/Services/Order/PrintfulOrderService.php',
    dependencies: ['PrintfulClientService', 'ShopRepository', 'VendorOrderServiceInterface'],
    methods: [
        { name: 'createOrUpdateVendorOrderForCart', params: 'Cart $cart, array $additionalData', returns: 'VendorOrderModelInterface', description: 'Create/update Printful order from cart' },
        { name: 'confirmVendorOrder', params: 'VendorOrderModelInterface $printfulOrder', returns: 'void', description: 'Confirm order with Printful (POST /orders/{id}/confirm)' },
        { name: 'syncVendorOrder', params: 'PrintfulOrder $printfulOrder', returns: 'void', description: 'Sync order status from Printful API' },
        { name: 'cancelVendorOrder', params: 'VendorOrderModelInterface $printfulOrder', returns: 'void', description: 'Cancel Printful order (DELETE /orders/{id})' },
        { name: 'transformCartItemForOrderApi', params: 'CartItem $cartItem, int $lineItemNumber', returns: 'array', description: 'Transform cart item to Printful API format' },
        { name: 'transformAddressForOrderApi', params: 'array $shippingAddress', returns: 'array', description: 'Transform shipping address for API' },
        { name: 'getTrackedShipmentsForVendorOrder', params: 'VendorOrderModelInterface $printfulOrder', returns: 'array', description: 'Extract shipment tracking data' },
        { name: 'getVendorOrderRecipient', params: 'VendorOrderModelInterface $printfulOrder', returns: 'OrderRecipient', description: 'Extract recipient ValueObject' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class PrintfulClientService {
        <<dependency>>
        +getAuthenticatedHttpClient()
    }
    class VendorOrderServiceInterface {
        <<interface>>
        +createOrUpdateVendorOrderForCart()
        +confirmVendorOrder()
        +cancelVendorOrder()
    }
    ${data.className} ..|> VendorOrderServiceInterface : implements
    ${data.className} --> PrintfulClientService : API calls`;
}

registerView('printful-order-service-code', {
    level: 4,
    parentId: 'orders-fulfillment',
    title: 'PrintfulOrderService Class',
    description: 'Printful API integration for order lifecycle management.',
    keyInsights: [
        'Implements VendorOrderServiceInterface for polymorphic vendor support',
        'API operations: create, confirm, sync, cancel',
        'transformCartItemForOrderApi() converts CartItem to Printful format',
        'external_id format: env-cart-{cart_id}',
        'Includes packing_slip with store branding',
        'Gift message support via additionalData',
        'TrackedShipment extraction from API response'
    ],
    generator: generateDiagram,
    data
});
