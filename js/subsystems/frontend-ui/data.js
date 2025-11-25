// ============================================================
// Frontend UI Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Pages (Routes)
        { id: 'home-page', name: 'Home Page', type: 'frontend', description: 'Landing page with product showcase', technology: 'Nuxt Page', filePath: 'pages/index.vue' },
        { id: 'builder-page', name: 'Product Builder', type: 'frontend', description: 'AI product creation interface', technology: 'Nuxt Page', filePath: 'pages/view/[type]/build.vue' },
        { id: 'cart-page', name: 'Cart & Checkout', type: 'frontend', description: 'Shopping cart and payment flow', technology: 'Nuxt Page', filePath: 'pages/cart.vue' },
        { id: 'orders-page', name: 'Orders', type: 'frontend', description: 'Order history and tracking', technology: 'Nuxt Page', filePath: 'pages/orders/index.vue' },
        { id: 'profile-page', name: 'Profile', type: 'frontend', description: 'User profile management', technology: 'Nuxt Page', filePath: 'pages/profile/index.vue' },

        // Pinia Stores
        { id: 'use-auth', name: 'useAuth', type: 'service', description: 'Authentication modal state', technology: 'Pinia Store', filePath: 'src/store/useAuth.js' },
        { id: 'use-user', name: 'useUser', type: 'service', description: 'Current user data & session', technology: 'Pinia Store', filePath: 'src/store/useUser.js' },
        { id: 'use-cart', name: 'useCart', type: 'service', description: 'Shopping cart & checkout state', technology: 'Pinia Store', filePath: 'src/store/useCart.js' },
        { id: 'use-builder', name: 'useBuilder', type: 'service', description: 'Product builder state', technology: 'Pinia Store', filePath: 'src/store/useBuilder.js' },
        { id: 'use-order', name: 'useOrder', type: 'service', description: 'Order information state', technology: 'Pinia Store', filePath: 'src/store/useOrder.js' },
        { id: 'use-product-search', name: 'useProductSearch', type: 'service', description: 'Product search state', technology: 'Pinia Store', filePath: 'src/store/useProductSearch.js' },

        // Services
        { id: 'api-service', name: 'apiService', type: 'service', description: 'Authenticated API calls with Bearer token', technology: 'Service', filePath: 'src/services/apiService.js' },
        { id: 'http-service', name: 'httpService', type: 'service', description: 'Unauthenticated calls with CSRF', technology: 'Service', filePath: 'src/services/httpService.js' },

        // API Client
        { id: 'auth-api', name: 'authApi', type: 'api', description: 'Authentication endpoints', technology: 'API Module', filePath: 'src/api/authApi.js' },
        { id: 'cart-api', name: 'cartApi', type: 'api', description: 'Cart management endpoints', technology: 'API Module', filePath: 'src/api/cartApi.js' },
        { id: 'product-api', name: 'productApi', type: 'api', description: 'Product query endpoints', technology: 'API Module', filePath: 'src/api/productApi.js' },
        { id: 'build-api', name: 'buildApi', type: 'api', description: 'Product builder endpoints', technology: 'API Module', filePath: 'src/api/buildApi.js' },
        { id: 'order-api', name: 'orderApi', type: 'api', description: 'Order management endpoints', technology: 'API Module', filePath: 'src/api/orderApi.js' },

        // External
        { id: 'backend-api', name: 'MugmeBro API', type: 'external', description: 'Laravel backend REST API', technology: 'REST API' },
        { id: 'pusher-ws', name: 'Pusher WebSocket', type: 'external', description: 'Real-time event broadcasting', technology: 'Laravel Echo' }
    ],
    relationships: [
        // Pages → Stores
        { from: 'builder-page', to: 'use-builder', label: 'Uses' },
        { from: 'cart-page', to: 'use-cart', label: 'Uses' },
        { from: 'orders-page', to: 'use-order', label: 'Uses' },
        { from: 'profile-page', to: 'use-user', label: 'Uses' },
        { from: 'home-page', to: 'use-product-search', label: 'Uses' },

        // Stores → Services
        { from: 'use-auth', to: 'http-service', label: 'Login/register' },
        { from: 'use-user', to: 'api-service', label: 'Fetch user' },
        { from: 'use-cart', to: 'api-service', label: 'Cart operations' },
        { from: 'use-builder', to: 'api-service', label: 'Build product' },

        // Services → API
        { from: 'api-service', to: 'auth-api', label: 'Routes to' },
        { from: 'api-service', to: 'cart-api', label: 'Routes to' },
        { from: 'api-service', to: 'product-api', label: 'Routes to' },
        { from: 'api-service', to: 'build-api', label: 'Routes to' },
        { from: 'api-service', to: 'order-api', label: 'Routes to' },
        { from: 'http-service', to: 'auth-api', label: 'CSRF routes' },

        // API → External
        { from: 'auth-api', to: 'backend-api', label: 'HTTP' },
        { from: 'cart-api', to: 'backend-api', label: 'HTTP' },
        { from: 'product-api', to: 'backend-api', label: 'HTTP' },
        { from: 'build-api', to: 'backend-api', label: 'HTTP' },
        { from: 'order-api', to: 'backend-api', label: 'HTTP' },

        // Real-time
        { from: 'use-builder', to: 'pusher-ws', label: 'Product updates' },
        { from: 'use-order', to: 'pusher-ws', label: 'Order updates' }
    ],
    nodeDetails: {
        'use-cart': {
            title: 'useCart Store',
            type: 'Pinia Store',
            description: 'Manages shopping cart state including items, coupons, shipping addresses, and checkout flow.',
            technology: 'Pinia / Vue 3',
            filePath: 'src/store/useCart.js',
            dependencies: ['apiService', 'cartApi']
        },
        'use-builder': {
            title: 'useBuilder Store',
            type: 'Pinia Store',
            description: 'Manages product builder state including selected product type, tags, description, and generation progress.',
            technology: 'Pinia / Vue 3',
            filePath: 'src/store/useBuilder.js',
            dependencies: ['apiService', 'buildApi', 'Pusher']
        },
        'api-service': {
            title: 'apiService',
            type: 'Service',
            description: 'Handles authenticated API calls with Bearer token management and automatic token refresh on 401 errors.',
            technology: 'JavaScript / Axios',
            filePath: 'src/services/apiService.js',
            dependencies: ['httpService']
        }
    }
};
