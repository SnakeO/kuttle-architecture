// ============================================================
// Order Detail Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'realtime-flow': {
        label: 'Real-time Updates',
        nodes: ['useOrder', 'pusher', 'orderTimeline'],
        edges: ['useOrder->pusher']
    }
};

const data = {
    pageName: 'Order Detail Page',
    filePath: 'pages/orders/[order_hash].vue',
    components: [
        { id: 'order-timeline', name: 'OrderTimeline', description: 'Status timeline', filePath: 'src/components/order/OrderTimeline.vue' },
        { id: 'order-summary', name: 'OrderSummary', description: 'Order totals', filePath: 'pages/orders/[order_hash].vue' },
        { id: 'product-list', name: 'ProductList', description: 'Ordered items', filePath: 'pages/orders/[order_hash].vue' }
    ],
    stores: [
        { id: 'use-order', name: 'useOrder', description: 'Order state' }
    ],
    apis: [
        { id: 'order-api', name: 'orderApi', description: 'Order details' }
    ],
    realtime: [
        { id: 'pusher', name: 'Pusher WebSocket', description: 'Order status updates' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Order Detail Page"]
        orderDetailVue["<b>pages/orders/[order_hash].vue</b><br/><small>Dynamic Route</small>"]
    end

    subgraph components["Vue Components"]
        orderTimeline["<b>OrderTimeline</b><br/><small>Status Timeline</small>"]
        orderSummary["<b>OrderSummary</b><br/><small>Totals</small>"]
        productList["<b>ProductList</b><br/><small>Ordered Items</small>"]
    end

    subgraph stores["Pinia Stores"]
        useOrder["<b>useOrder</b>"]
    end

    subgraph api["API Layer"]
        orderApi["<b>orderApi</b>"]
    end

    subgraph realtime["Real-time"]
        pusher["<b>Pusher WebSocket</b><br/><small>Status Updates</small>"]
    end

    orderDetailVue -->|"renders"| orderTimeline
    orderDetailVue -->|"renders"| orderSummary
    orderDetailVue -->|"renders"| productList

    orderTimeline -->|"status"| useOrder
    orderSummary -->|"totals"| useOrder
    productList -->|"items"| useOrder

    useOrder -->|"fetch order"| orderApi
    useOrder -->|"listen"| pusher

    classDef page fill:#14b8a6,stroke:#0d9488,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class orderDetailVue page
    class orderTimeline,orderSummary,productList component
    class useOrder store
    class orderApi api
    class pusher external`;
}

registerView('page-order-detail', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Order Detail Page',
    description: 'Individual order view with timeline tracking, product list, and real-time status updates.',
    keyInsights: [
        'Dynamic route [order_hash] loads order by unique hash',
        'OrderTimeline shows fulfillment progress',
        'Real-time updates via Pusher for status changes',
        'Displays shipping info, payment details, and ordered items'
    ],
    flows: flows,
    sequences: [
        {
            title: 'Load Order Details',
            description: 'Page loads order details from API using URL hash',
            diagram: `sequenceDiagram
    participant R as Router
    participant P as [order_hash].vue
    participant S as useOrder
    participant A as orderApi
    participant API as MugmeBro API
    participant PS as Pusher

    R->>P: Navigate to /orders/:hash
    P->>P: useAsyncData()
    P->>S: fetchOrder(hash)
    S->>A: GET /orders/:hash
    A->>API: Fetch order
    API-->>A: Order data
    A-->>S: Store order
    S->>PS: Subscribe to channel
    S-->>P: Render components
    P-->>R: Page ready`
        },
        {
            title: 'Real-time Status Update',
            description: 'Order status changes trigger automatic UI update',
            diagram: `sequenceDiagram
    participant PF as Printful
    participant API as MugmeBro API
    participant PS as Pusher
    participant S as useOrder
    participant OT as OrderTimeline
    participant U as User

    PF->>API: Webhook: status changed
    API->>API: Update order in DB
    API->>PS: Broadcast order.updated
    PS-->>S: WebSocket event
    S->>S: updateOrder(data)
    S-->>OT: Reactive update
    OT-->>U: Show new status step

    Note over OT,U: Timeline animates to new state`
        },
        {
            title: 'View Tracking Info',
            description: 'User clicks tracking link to view shipment',
            diagram: `sequenceDiagram
    participant U as User
    participant OT as OrderTimeline
    participant W as Window

    U->>OT: Click tracking link
    OT->>W: window.open(trackingUrl)
    W-->>U: Carrier tracking page`
        }
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-order-detail', {
        'useOrder': 'store-useOrder-code'
    });
}
