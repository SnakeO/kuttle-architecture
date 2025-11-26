// ============================================================
// Orders Listing Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    }
};

const data = {
    pageName: 'Orders Listing Page',
    filePath: 'pages/orders/index.vue',
    components: [
        { id: 'orders-list', name: 'OrdersList', description: 'List of user orders', filePath: 'pages/orders/index.vue' },
        { id: 'pagination', name: 'Pagination', description: 'Page navigation', filePath: 'src/components/ui/pagination/Pagination.vue' }
    ],
    stores: [
        { id: 'use-order', name: 'useOrder', description: 'Order state' },
        { id: 'use-user', name: 'useUser', description: 'User session' }
    ],
    apis: [
        { id: 'order-api', name: 'orderApi', description: 'Order queries' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Orders Listing Page"]
        ordersVue["<b>pages/orders/index.vue</b><br/><small>Order History</small>"]
    end

    subgraph components["Vue Components"]
        ordersList["<b>OrdersList</b><br/><small>Order List</small>"]
        pagination["<b>Pagination</b><br/><small>Page Nav</small>"]
    end

    subgraph stores["Pinia Stores"]
        useOrder["<b>useOrder</b>"]
        useUser["<b>useUser</b>"]
    end

    subgraph api["API Layer"]
        orderApi["<b>orderApi</b>"]
    end

    ordersVue -->|"renders"| ordersList
    ordersVue -->|"renders"| pagination

    ordersList -->|"order data"| useOrder
    ordersVue -->|"auth check"| useUser

    useOrder -->|"fetch orders"| orderApi

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff

    class ordersVue page
    class ordersList,pagination component
    class useOrder,useUser store
    class orderApi api`;
}

registerView('page-orders', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Orders Listing Page',
    description: 'User order history with status tracking and pagination.',
    keyInsights: [
        'Displays all user orders with status, dates, and totals',
        'useOrder store manages order list state',
        'Requires authentication (useUser)',
        'Click an order to view detailed order information'
    ],
    flows: flows,
    sequences: [
        {
            title: 'Load Orders',
            description: 'Page loads user order history on mount',
            diagram: `sequenceDiagram
    participant U as User
    participant P as orders/index.vue
    participant S as useOrder
    participant A as orderApi
    participant API as MugmeBro API

    U->>P: Navigate to /orders
    P->>P: onMounted()
    P->>S: fetchOrders()
    S->>A: GET /orders
    A->>API: Fetch user orders
    API-->>A: Order list
    A-->>S: Store orders
    S-->>P: Reactive update
    P-->>U: Display OrdersList`
        },
        {
            title: 'Paginate Orders',
            description: 'User navigates through order pages',
            diagram: `sequenceDiagram
    participant U as User
    participant PG as Pagination
    participant P as orders/index.vue
    participant S as useOrder
    participant A as orderApi
    participant API as MugmeBro API

    U->>PG: Click page number
    PG->>P: emit page-change(page)
    P->>S: fetchOrders(page)
    S->>A: GET /orders?page={n}
    A->>API: Fetch page
    API-->>A: Paginated orders
    A-->>S: Update store
    S-->>P: Reactive update
    P-->>U: Show new page`
        },
        {
            title: 'View Order Details',
            description: 'User clicks to view individual order',
            diagram: `sequenceDiagram
    participant U as User
    participant OL as OrdersList
    participant R as Router

    U->>OL: Click order row
    OL->>R: navigateTo(/orders/:hash)
    R-->>U: Load Order Detail page`
        }
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-orders', {
        'useOrder': 'store-useOrder-code',
        'useUser': 'store-useUser-code'
    });
}
