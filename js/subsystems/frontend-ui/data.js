// ============================================================
// Frontend UI Subsystem - Data
// Page-centric structure with drill-down support
// ============================================================

export const data = {
    nodes: [
        // Product Discovery Pages
        { id: 'home-page', name: 'Home Page', type: 'page', description: 'Landing page with product showcase and featured items', technology: 'Nuxt Page', filePath: 'pages/index.vue' },
        { id: 'leggings-listing', name: 'Leggings Listing', type: 'page', description: 'Browse and search leggings products with filters', technology: 'Nuxt Page', filePath: 'pages/view/leggings/index.vue' },
        { id: 'boxers-listing', name: 'Boxers Listing', type: 'page', description: 'Browse and search boxers products', technology: 'Nuxt Page', filePath: 'pages/view/boxers/index.vue' },
        { id: 'product-detail', name: 'Product Detail', type: 'page', description: 'Individual product view with gallery and add to cart', technology: 'Nuxt Dynamic Page', filePath: 'pages/view/leggings/[slug].vue' },

        // Product Creation Pages
        { id: 'builder-page', name: 'Product Builder', type: 'page', description: 'AI-powered product creation with tag selection and preview', technology: 'Nuxt Page', filePath: 'pages/view/leggings/builder/index.vue' },

        // Shopping Flow Pages
        { id: 'cart-checkout', name: 'Cart & Checkout', type: 'page', description: 'Shopping cart with shipping selection and Stripe payment', technology: 'Slide-over Component', filePath: 'src/components/checkout/cart/Cart.vue' },

        // Account Management Pages
        { id: 'orders-listing', name: 'Orders Listing', type: 'page', description: 'User order history with status tracking', technology: 'Nuxt Page', filePath: 'pages/orders/index.vue' },
        { id: 'order-detail', name: 'Order Detail', type: 'page', description: 'Individual order view with timeline and products', technology: 'Nuxt Dynamic Page', filePath: 'pages/orders/[order_hash].vue' },
        { id: 'profile-page', name: 'Profile', type: 'page', description: 'User profile settings and password management', technology: 'Nuxt Page', filePath: 'pages/profile/index.vue' },

        // Admin Pages
        { id: 'admin-released', name: 'Admin Released', type: 'page', description: 'Admin view of published products', technology: 'Nuxt Page', filePath: 'pages/admin/released/index.vue' },
        { id: 'admin-unreleased', name: 'Admin Unreleased', type: 'page', description: 'Admin view of pending/draft products', technology: 'Nuxt Page', filePath: 'pages/admin/unreleased/index.vue' }
    ],
    relationships: [
        // Discovery flow
        { from: 'home-page', to: 'leggings-listing', label: 'Browse' },
        { from: 'home-page', to: 'boxers-listing', label: 'Browse' },
        { from: 'leggings-listing', to: 'product-detail', label: 'View product' },
        { from: 'boxers-listing', to: 'product-detail', label: 'View product' },

        // Builder flow
        { from: 'leggings-listing', to: 'builder-page', label: 'Create custom' },
        { from: 'builder-page', to: 'product-detail', label: 'View created' },

        // Shopping flow
        { from: 'product-detail', to: 'cart-checkout', label: 'Add to cart' },
        { from: 'cart-checkout', to: 'order-detail', label: 'Order placed' },

        // Account flow
        { from: 'profile-page', to: 'orders-listing', label: 'View orders' },
        { from: 'orders-listing', to: 'order-detail', label: 'View details' },

        // Admin flow
        { from: 'admin-unreleased', to: 'admin-released', label: 'Release' }
    ],
    nodeDetails: {
        'home-page': {
            title: 'Home Page',
            type: 'Nuxt Page',
            description: 'Landing page displaying product showcase, featured items, and promotional content. Entry point for product discovery.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/index.vue',
            components: ['FrontPage', 'Banner', 'Nav', 'ProductGrid'],
            stores: ['useProductSearch', 'useProductFilters', 'useBanner']
        },
        'leggings-listing': {
            title: 'Leggings Listing',
            type: 'Nuxt Page',
            description: 'Product listing page with search, filters, and grid display. Supports pagination and sorting.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/view/leggings/index.vue',
            components: ['ProductGrid', 'ProductSearch', 'ProductFilters', 'Pagination'],
            stores: ['useProductSearch', 'useProductFilters', 'useProductPages']
        },
        'product-detail': {
            title: 'Product Detail',
            type: 'Nuxt Dynamic Page',
            description: 'Individual product view showing gallery, details, sizing guide, and add-to-cart functionality.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/view/leggings/[slug].vue',
            components: ['ProductDetails', 'ProductGallery', 'SizeGuide', 'AddToCartButton'],
            stores: ['useCart', 'useUser']
        },
        'builder-page': {
            title: 'Product Builder',
            type: 'Nuxt Page',
            description: 'AI-powered product creation interface. Users select tags, enter descriptions, and generate custom designs via DALL-E.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/view/leggings/builder/index.vue',
            components: ['ProductBuilder', 'SkinPicker', 'WordTag', 'CountdownTimer'],
            stores: ['useBuilder', 'useLogo'],
            realtime: 'WebSocket updates via Pusher for generation progress'
        },
        'cart-checkout': {
            title: 'Cart & Checkout',
            type: 'Slide-over Component',
            description: 'Shopping cart slide-over with item management, coupon entry, shipping address, rate selection, and Stripe checkout.',
            technology: 'Vue 3 Component',
            filePath: 'src/components/checkout/cart/Cart.vue',
            components: ['CartItem', 'CartSummary', 'CouponEntry', 'ShippingInfo', 'ShippingRates'],
            stores: ['useCart', 'useUser']
        },
        'orders-listing': {
            title: 'Orders Listing',
            type: 'Nuxt Page',
            description: 'User order history showing all past orders with status, dates, and totals.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/orders/index.vue',
            components: ['OrdersList', 'Pagination'],
            stores: ['useOrder', 'useUser']
        },
        'order-detail': {
            title: 'Order Detail',
            type: 'Nuxt Dynamic Page',
            description: 'Individual order view with timeline tracking, product list, shipping info, and payment details.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/orders/[order_hash].vue',
            components: ['OrderTimeline', 'OrderSummary', 'ProductList'],
            stores: ['useOrder'],
            realtime: 'WebSocket updates for order status changes'
        },
        'profile-page': {
            title: 'Profile',
            type: 'Nuxt Page',
            description: 'User account settings including personal information and password management.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/profile/index.vue',
            components: ['UpdatePasswordForm', 'UpdatePersonalInformationForm'],
            stores: ['useUser']
        },
        'admin-released': {
            title: 'Admin Released',
            type: 'Nuxt Page',
            description: 'Admin view for managing published/released products.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/admin/released/index.vue',
            components: ['ProductGrid'],
            stores: ['useUser']
        },
        'admin-unreleased': {
            title: 'Admin Unreleased',
            type: 'Nuxt Page',
            description: 'Admin view for managing pending/unreleased products awaiting approval.',
            technology: 'Nuxt 3 / Vue 3',
            filePath: 'pages/admin/unreleased/index.vue',
            components: ['ProductGrid'],
            stores: ['useUser']
        }
    }
};
