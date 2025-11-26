// ============================================================
// C3 Components Overview - Diagram Generator
// Auto-builds from registered subsystems with grouped layout
// ============================================================

import { getSubsystems } from '../../core/registry.js';

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'customer-journey': {
        label: 'Customer Journey',
        nodes: ['frontendUI', 'userMgmt', 'shopping', 'orders', 'emailNotif'],
        edges: ['frontendUI->userMgmt', 'frontendUI->shopping', 'userMgmt->shopping', 'shopping->orders', 'orders->emailNotif']
    },
    'product-pipeline': {
        label: 'Product Pipeline',
        nodes: ['frontendUI', 'productCreate', 'imageProc', 'searchDisc', 'shopping', 'asyncJobs'],
        edges: ['frontendUI->productCreate', 'productCreate->imageProc', 'productCreate->searchDisc', 'productCreate->shopping', 'asyncJobs->productCreate', 'asyncJobs->imageProc']
    },
    'realtime': {
        label: 'Real-time Updates',
        nodes: ['frontendUI', 'broadcast', 'productCreate', 'orders'],
        edges: ['frontendUI->broadcast', 'productCreate->broadcast', 'orders->broadcast']
    },
    'search': {
        label: 'Search Flow',
        nodes: ['frontendUI', 'searchDisc', 'productCreate'],
        edges: ['frontendUI->searchDisc', 'productCreate->searchDisc']
    }
};

export function generateDiagram() {
    // IMPORTANT: Node IDs must NOT have hyphens (Mermaid breaks them)
    // IMPORTANT: Use simple subgraph "Label" syntax (not subgraph id["Label"])
    // IMPORTANT: Don't use direction LR inside subgraphs

    return `graph TB
    subgraph "Client Layer"
        frontendUI["<b>Frontend UI</b><br/><small>Nuxt 3 / Vue 3</small>"]
    end

    subgraph "Customer Journey"
        userMgmt["<b>User Management</b><br/><small>Auth & Profiles</small>"]
        shopping["<b>Shopping & Checkout</b><br/><small>Cart & Payments</small>"]
        orders["<b>Orders & Fulfillment</b><br/><small>Printful Integration</small>"]
    end

    subgraph "Product Pipeline"
        productCreate["<b>Product Creation</b><br/><small>Build → Produce → Release</small>"]
        imageProc["<b>Image Processing</b><br/><small>DALL-E & CDN</small>"]
        searchDisc["<b>Search & Discovery</b><br/><small>Algolia</small>"]
    end

    subgraph "Infrastructure"
        asyncJobs["<b>Async Jobs</b><br/><small>Queue Processing</small>"]
        broadcast["<b>Broadcasting</b><br/><small>Real-time Events</small>"]
        emailNotif["<b>Email</b><br/><small>Notifications</small>"]
    end

    %% Frontend connects to backend subsystems
    frontendUI -->|"auth"| userMgmt
    frontendUI -->|"shop"| shopping
    frontendUI -->|"build"| productCreate
    frontendUI -->|"search"| searchDisc
    frontendUI -->|"real-time"| broadcast

    %% Customer Journey Flow
    userMgmt -->|"authenticates"| shopping
    shopping -->|"creates"| orders

    %% Product Pipeline Flow
    productCreate -->|"generates"| imageProc
    productCreate -->|"indexes"| searchDisc
    productCreate -->|"lists in"| shopping

    %% Cross-domain Interactions
    orders -->|"notifies"| emailNotif
    productCreate -->|"broadcasts"| broadcast
    orders -->|"broadcasts"| broadcast

    %% Infrastructure supports all
    asyncJobs -->|"processes"| productCreate
    asyncJobs -->|"processes"| orders
    asyncJobs -->|"processes"| imageProc

    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef frontend fill:#06b6d4,stroke:#0891b2,color:#fff

    class userMgmt,shopping,orders,productCreate,imageProc,searchDisc,asyncJobs,broadcast,emailNotif service
    class frontendUI frontend`;
}
