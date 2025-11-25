// ============================================================
// Orders Listing Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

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

    ordersVue --> ordersList
    ordersVue --> pagination

    ordersList --> useOrder
    ordersVue --> useUser

    useOrder --> orderApi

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
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-orders', {
        'useOrder': 'store-useOrder-code',
        'useUser': 'store-useUser-code'
    });
}
