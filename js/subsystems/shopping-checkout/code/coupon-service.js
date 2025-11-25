// ============================================================
// CouponService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'CouponService',
    filePath: 'app/Services/Checkout/Cart/CouponService.php',
    dependencies: ['CartService'],
    methods: [
        { name: 'checkAppliedCoupons', params: 'Cart $cart', returns: 'void', description: 'Re-validate applied coupons, remove invalid ones' },
        { name: 'applyCouponToCart', params: 'string $code, Cart $cart', returns: 'AppliedCoupon', description: 'Validate and apply a coupon code' },
        { name: 'removeCouponFromCart', params: 'string $code, Cart $cart', returns: 'void', description: 'Remove a coupon from the cart' },
        { name: 'calculateDiscount', params: 'Coupon $coupon, Cart $cart', returns: 'float', description: 'Calculate discount amount (fixed or percentage)' },
        { name: 'calculateShippingDiscount', params: 'Coupon $coupon, Cart $cart', returns: 'float', description: 'Calculate shipping discount amount' }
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

registerView('coupon-service-code', {
    level: 4,
    parentId: 'shopping-checkout',
    title: 'CouponService Class',
    description: 'Coupon validation, application, and discount calculation.',
    keyInsights: [
        'Validates coupon: active, not expired, usage limits',
        'Supports percentage and fixed-amount discounts',
        'Separate shipping discount calculation',
        'checkAppliedCoupons() re-validates on checkout',
        'AppliedCoupon stores calculated discount amount',
        'Uses Laravel app() container for CartService (circular dep)'
    ],
    generator: generateDiagram,
    data
});
