// ============================================================
// useCart Store - C4 Code Level View
// ============================================================

import { registerView } from '../../../../core/registry.js';

const data = {
    className: 'useCart',
    filePath: 'src/store/useCart.js',
    dependencies: ['cartApi', 'useUser', 'useNotification'],
    state: [
        { name: 'cart', type: 'Object|null', description: 'Current cart data' },
        { name: 'cartLoading', type: 'boolean', description: 'Loading state' },
        { name: 'checkoutState', type: 'string', description: 'enter-shipping-address | select-shipping-rate | shipping-rate-unavailable' },
        { name: 'checkoutSubmitting', type: 'boolean', description: 'Checkout in progress' },
        { name: 'editShippingAddress', type: 'Object|null', description: 'Address form data' },
        { name: 'selectedShippingRate', type: 'Object|null', description: 'Selected shipping rate' }
    ],
    getters: [
        { name: 'useCartBus', returns: 'EventBus', description: 'Event bus for cart events' }
    ],
    actions: [
        { name: 'loadCart', params: '', returns: 'Promise<void>', description: 'Load cart from session via cartApi' },
        { name: 'addProductToCart', params: 'payload', returns: 'Promise<void>', description: 'Add item to cart' },
        { name: 'updateProductInCart', params: 'itemId, payload', returns: 'Promise<void>', description: 'Update cart item quantity/variant' },
        { name: 'applyCoupon', params: 'couponCode', returns: 'Promise<void>', description: 'Apply coupon code to cart' },
        { name: 'removeCoupon', params: 'appliedCouponId', returns: 'Promise<void>', description: 'Remove applied coupon' },
        { name: 'selectShippingRate', params: 'shippingRate', returns: 'Promise<void>', description: 'Select shipping rate for cart' },
        { name: 'saveEditShippingAddressToCart', params: '', returns: 'Promise<void>', description: 'Save shipping address to cart' },
        { name: 'getCheckoutUrl', params: '', returns: 'Promise<string>', description: 'Get Stripe checkout URL' }
    ]
};

function generateDiagram() {
    const stateLines = data.state.map(s =>
        `        -${s.name}: ${s.type}`
    ).join('\n');

    const getterLines = data.getters.map(g =>
        `        +${g.name}() ${g.returns}`
    ).join('\n');

    const actionLines = data.actions.map(a =>
        `        +${a.name}(${a.params}) ${a.returns}`
    ).join('\n');

    return `classDiagram
    class useCart {
        <<Pinia Store>>
${stateLines}
${getterLines}
${actionLines}
    }

    class cartApi {
        <<dependency>>
    }
    class useUser {
        <<dependency>>
    }

    useCart --> cartApi : calls
    useCart --> useUser : depends on`;
}

registerView('store-useCart-code', {
    level: 4,
    parentId: 'page-cart-checkout',
    title: 'useCart Store',
    description: 'Pinia store managing shopping cart state, checkout flow, and Stripe integration.',
    keyInsights: [
        'Manages cart state, items, coupons, and shipping',
        'checkoutState tracks flow: address → rates → payment',
        'loadCart() fetches session cart via cartApi',
        'getCheckoutUrl() returns Stripe hosted checkout URL',
        'Uses event bus for cart open/close events',
        'Integrates with useUser for guest-to-user migration'
    ],
    generator: generateDiagram,
    data
});
