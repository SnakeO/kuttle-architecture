// ============================================================
// Frontend UI Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'product-builder': {
        label: 'Product Builder Flow',
        nodes: ['builderPage', 'useBuilder', 'apiSvc', 'buildApi', 'backendApi', 'pusherWs'],
        edges: [
            'builderPage->useBuilder',
            'useBuilder->apiSvc',
            'apiSvc->buildApi',
            'buildApi->backendApi',
            'useBuilder->pusherWs'
        ]
    },
    'shopping-cart': {
        label: 'Shopping Cart Flow',
        nodes: ['cartPage', 'useCart', 'apiSvc', 'cartApi', 'backendApi'],
        edges: [
            'cartPage->useCart',
            'useCart->apiSvc',
            'apiSvc->cartApi',
            'cartApi->backendApi'
        ]
    },
    'authentication': {
        label: 'Authentication Flow',
        nodes: ['useAuth', 'useUser', 'httpSvc', 'apiSvc', 'authApi', 'backendApi'],
        edges: [
            'useAuth->httpSvc',
            'useUser->apiSvc',
            'httpSvc->authApi',
            'apiSvc->authApi',
            'authApi->backendApi'
        ]
    },
    'real-time': {
        label: 'Real-time Updates',
        nodes: ['useBuilder', 'useOrder', 'pusherWs'],
        edges: [
            'useBuilder->pusherWs',
            'useOrder->pusherWs'
        ]
    },
    'data-flow': {
        label: 'Data Flow (Top to Bottom)',
        nodes: ['homePage', 'builderPage', 'cartPage', 'useBuilder', 'useCart', 'useUser', 'apiSvc', 'httpSvc', 'productApi', 'cartApi', 'buildApi', 'backendApi'],
        edges: [
            'homePage->useSearch',
            'builderPage->useBuilder',
            'cartPage->useCart',
            'useBuilder->apiSvc',
            'useCart->apiSvc',
            'apiSvc->productApi',
            'apiSvc->cartApi',
            'apiSvc->buildApi',
            'productApi->backendApi',
            'cartApi->backendApi',
            'buildApi->backendApi'
        ]
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph pages["Pages (Routes)"]
        homePage["<b>Home</b><br/><small>Product Grid</small>"]
        builderPage["<b>Product Builder</b><br/><small>AI Creation</small>"]
        cartPage["<b>Cart/Checkout</b><br/><small>Payment Flow</small>"]
        ordersPage["<b>Orders</b><br/><small>History</small>"]
        profilePage["<b>Profile</b><br/><small>Settings</small>"]
    end

    subgraph stores["Pinia Stores"]
        useAuth["<b>useAuth</b><br/><small>Modal State</small>"]
        useUser["<b>useUser</b><br/><small>Session</small>"]
        useCart["<b>useCart</b><br/><small>Cart State</small>"]
        useBuilder["<b>useBuilder</b><br/><small>Builder State</small>"]
        useOrder["<b>useOrder</b><br/><small>Order State</small>"]
        useSearch["<b>useProductSearch</b><br/><small>Search State</small>"]
    end

    subgraph services["Services"]
        apiSvc["<b>apiService</b><br/><small>Bearer Auth</small>"]
        httpSvc["<b>httpService</b><br/><small>CSRF</small>"]
    end

    subgraph api["API Client"]
        authApi["<b>authApi</b>"]
        cartApi["<b>cartApi</b>"]
        productApi["<b>productApi</b>"]
        buildApi["<b>buildApi</b>"]
        orderApi["<b>orderApi</b>"]
    end

    subgraph external["External"]
        backendApi["<b>MugmeBro API</b><br/><small>Laravel</small>"]
        pusherWs["<b>Pusher</b><br/><small>WebSocket</small>"]
    end

    %% Pages → Stores
    homePage --> useSearch
    builderPage --> useBuilder
    cartPage --> useCart
    ordersPage --> useOrder
    profilePage --> useUser

    %% Auth flow
    useAuth --> httpSvc
    useUser --> apiSvc

    %% Store → Service
    useCart --> apiSvc
    useBuilder --> apiSvc
    useOrder --> apiSvc
    useSearch --> apiSvc

    %% Service → API
    httpSvc --> authApi
    apiSvc --> authApi
    apiSvc --> cartApi
    apiSvc --> productApi
    apiSvc --> buildApi
    apiSvc --> orderApi

    %% API → Backend
    authApi --> backendApi
    cartApi --> backendApi
    productApi --> backendApi
    buildApi --> backendApi
    orderApi --> backendApi

    %% Real-time
    useBuilder -->|"product updates"| pusherWs
    useOrder -->|"order updates"| pusherWs

    classDef frontend fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef api fill:#ff7b72,stroke:#da3633,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class homePage,builderPage,cartPage,ordersPage,profilePage frontend
    class useAuth,useUser,useCart,useBuilder,useOrder,useSearch,apiSvc,httpSvc service
    class authApi,cartApi,productApi,buildApi,orderApi api
    class backendApi,pusherWs external`;
}
