// ============================================================
// Frontend UI Subsystem - Diagram Generator
// Page-centric view with User Journey groupings
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'discovery': {
        label: 'Product Discovery Flow',
        nodes: ['homePage', 'leggingsListing', 'boxersListing', 'productDetail', 'useCart'],
        edges: [
            'homePage->leggingsListing',
            'homePage->boxersListing',
            'leggingsListing->productDetail',
            'boxersListing->productDetail',
            'productDetail->useCart'
        ]
    },
    'creation': {
        label: 'Product Creation Flow',
        nodes: ['leggingsListing', 'builderPage', 'productDetail', 'useBuilder', 'buildApi'],
        edges: [
            'leggingsListing->builderPage',
            'builderPage->productDetail',
            'builderPage->useBuilder',
            'useBuilder->buildApi'
        ]
    },
    'shopping': {
        label: 'Shopping & Checkout Flow',
        nodes: ['productDetail', 'cartCheckout', 'orderDetail', 'useCart', 'cartApi'],
        edges: [
            'productDetail->cartCheckout',
            'cartCheckout->orderDetail',
            'productDetail->useCart',
            'cartCheckout->useCart',
            'useCart->cartApi'
        ]
    },
    'account': {
        label: 'Account Management Flow',
        nodes: ['profilePage', 'ordersListing', 'orderDetail', 'useUser', 'useOrder'],
        edges: [
            'profilePage->ordersListing',
            'ordersListing->orderDetail',
            'profilePage->useUser',
            'ordersListing->useOrder',
            'orderDetail->useOrder'
        ]
    },
    'admin': {
        label: 'Admin Flow',
        nodes: ['adminReleased', 'adminUnreleased', 'useUser'],
        edges: [
            'adminUnreleased->adminReleased',
            'adminReleased->useUser',
            'adminUnreleased->useUser'
        ]
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph discovery["Product Discovery"]
        homePage["<b>Home</b><br/><small>Product Showcase</small>"]
        leggingsListing["<b>Leggings Listing</b><br/><small>Browse & Search</small>"]
        boxersListing["<b>Boxers Listing</b><br/><small>Browse Products</small>"]
        productDetail["<b>Product Detail</b><br/><small>[slug] View</small>"]
    end

    subgraph creation["Product Creation"]
        builderPage["<b>Product Builder</b><br/><small>AI Customization</small>"]
    end

    subgraph shopping["Shopping Flow"]
        cartCheckout["<b>Cart & Checkout</b><br/><small>Payment Flow</small>"]
    end

    subgraph account["Account Management"]
        ordersListing["<b>Orders</b><br/><small>Order History</small>"]
        orderDetail["<b>Order Detail</b><br/><small>[hash] View</small>"]
        profilePage["<b>Profile</b><br/><small>Account Settings</small>"]
    end

    subgraph admin["Administration"]
        adminReleased["<b>Admin Released</b><br/><small>Published Products</small>"]
        adminUnreleased["<b>Admin Unreleased</b><br/><small>Pending Products</small>"]
    end

    subgraph stores["State Management"]
        useBuilder["<b>useBuilder</b><br/><small>Pinia Store</small>"]
        useCart["<b>useCart</b><br/><small>Pinia Store</small>"]
        useUser["<b>useUser</b><br/><small>Pinia Store</small>"]
        useOrder["<b>useOrder</b><br/><small>Pinia Store</small>"]
    end

    subgraph api["API Layer"]
        buildApi["<b>buildApi</b><br/><small>API Module</small>"]
        cartApi["<b>cartApi</b><br/><small>API Module</small>"]
    end

    %% Discovery navigation
    homePage -->|"browse"| leggingsListing
    homePage -->|"browse"| boxersListing
    leggingsListing -->|"view"| productDetail
    boxersListing -->|"view"| productDetail

    %% Builder flow
    leggingsListing -->|"create"| builderPage
    builderPage -->|"product ready"| productDetail

    %% Shopping flow
    productDetail -->|"add to cart"| cartCheckout
    cartCheckout -->|"order placed"| orderDetail

    %% Account flow
    ordersListing -->|"view"| orderDetail
    profilePage -->|"view orders"| ordersListing

    %% Admin flow
    adminUnreleased -->|"release"| adminReleased

    %% Page → Store relationships
    builderPage -->|"manages state"| useBuilder
    productDetail -->|"add to cart"| useCart
    cartCheckout -->|"manages cart"| useCart
    profilePage -->|"auth state"| useUser
    ordersListing -->|"order data"| useOrder
    orderDetail -->|"order data"| useOrder
    adminReleased -->|"auth"| useUser
    adminUnreleased -->|"auth"| useUser

    %% Store → API relationships
    useBuilder -->|"build()"| buildApi
    useCart -->|"cart ops"| cartApi

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef dynamicPage fill:#14b8a6,stroke:#0d9488,color:#fff
    classDef adminPage fill:#f97316,stroke:#ea580c,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef apiModule fill:#f59e0b,stroke:#d97706,color:#fff

    class homePage,leggingsListing,boxersListing,builderPage,cartCheckout,ordersListing,profilePage page
    class productDetail,orderDetail dynamicPage
    class adminReleased,adminUnreleased adminPage
    class useBuilder,useCart,useUser,useOrder store
    class buildApi,cartApi apiModule`;
}
