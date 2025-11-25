// ============================================================
// cartApi - C4 Code Level View
// ============================================================

import { registerView } from '../../../../core/registry.js';

const data = {
    className: 'cartApi',
    filePath: 'src/api/cartApi.js',
    dependencies: ['apiService'],
    endpoints: [
        { name: 'sessionCart', method: 'GET', path: '/api/v1/carts/session', description: 'Get current session cart' },
        { name: 'addItemToCart', method: 'POST', path: '/api/v1/carts/{uuid}/items', description: 'Add product to cart' },
        { name: 'updateItemInCart', method: 'PUT', path: '/api/v1/carts/{uuid}/items/{id}', description: 'Update cart item' },
        { name: 'applyCoupon', method: 'POST', path: '/api/v1/carts/{uuid}/coupons', description: 'Apply coupon code' },
        { name: 'removeCoupon', method: 'DELETE', path: '/api/v1/carts/{uuid}/coupons/{id}', description: 'Remove applied coupon' },
        { name: 'updateCart', method: 'PUT', path: '/api/v1/carts/{uuid}', description: 'Update cart (shipping address/rate)' },
        { name: 'getCheckoutUrl', method: 'GET', path: '/api/v1/carts/{uuid}/checkout-url', description: 'Get Stripe checkout URL' }
    ]
};

function generateDiagram() {
    const endpointLines = data.endpoints.map(e =>
        `        +${e.name}() ${e.method} ${e.path}`
    ).join('\n');

    return `classDiagram
    class cartApi {
        <<API Module>>
${endpointLines}
    }

    class apiService {
        <<dependency>>
        +get(url) Response
        +post(url, data) Response
        +put(url, data) Response
        +delete(url) Response
    }

    class MugmeBroAPI {
        <<external>>
        /api/v1/carts/*
    }

    cartApi --> apiService : uses
    apiService --> MugmeBroAPI : HTTP`;
}

registerView('api-cartApi-code', {
    level: 4,
    parentId: 'page-cart-checkout',
    title: 'cartApi Module',
    description: 'API client module for cart operations including items, coupons, shipping, and checkout.',
    keyInsights: [
        'sessionCart() retrieves or creates cart for current session',
        'addItemToCart() adds product with variant selection',
        'updateCart() saves shipping address and rate selection',
        'getCheckoutUrl() returns Stripe hosted checkout URL',
        'All requests authenticated via apiService Bearer token'
    ],
    generator: generateDiagram,
    data
});
