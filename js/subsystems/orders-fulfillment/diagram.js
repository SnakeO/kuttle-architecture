// ============================================================
// Orders & Fulfillment Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'place-order': {
        label: 'Place Order',
        nodes: ['cartOrderCtrl', 'orderSvc', 'printfulSvc', 'printfulClient', 'printful', 'order', 'printfulOrder'],
        edges: ['cartOrderCtrl->orderSvc', 'orderSvc->printfulSvc', 'printfulSvc->printfulClient', 'printfulClient->printful', 'orderSvc->order', 'printfulSvc->printfulOrder']
    },
    'confirmation': {
        label: 'Order Confirmation',
        nodes: ['stripeCtrl', 'orderSvc', 'order', 'mailObs'],
        edges: ['stripeCtrl->orderSvc', 'orderSvc->order', 'mailObs->order']
    },
    'post-payment': {
        label: 'Post-Payment Processing',
        nodes: ['orderSvc', 'finishJob', 'thankYouJob', 'openai'],
        edges: ['orderSvc->finishJob', 'finishJob->thankYouJob', 'thankYouJob->openai']
    },
    'status-sync': {
        label: 'Status Sync',
        nodes: ['orderCtrl', 'syncJob', 'statusObs', 'order'],
        edges: ['orderCtrl->syncJob', 'statusObs->order']
    },
    'refund': {
        label: 'Order Refund',
        nodes: ['orderCtrl', 'stripe'],
        edges: ['orderCtrl->stripe']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Controllers"
        orderCtrl["<b>OrderController</b><br/><small>CRUD, Cancel</small>"]
        cartOrderCtrl["<b>CartOrderController</b><br/><small>Cart-based Ops</small>"]
        stripeCtrl["<b>StripeOrderConfirmationController</b><br/><small>Checkout Confirm</small>"]
    end

    subgraph "Services"
        orderSvc["<b>OrderService</b><br/><small>Order Logic</small>"]
        printfulSvc["<b>PrintfulOrderService</b><br/><small>Fulfillment API</small>"]
        printfulClient["<b>PrintfulClientService</b><br/><small>API Client</small>"]
    end

    subgraph "Jobs (Async)"
        finishJob["<b>FinishWorkingOnOrderJob</b><br/><small>Post-payment</small>"]
        syncJob["<b>SyncPrintfulOrderJob</b><br/><small>Status Sync</small>"]
        thankYouJob["<b>AddThankYouNoteJob</b><br/><small>AI Generation</small>"]
    end

    subgraph "Observers"
        statusObs["<b>PrintfulOrderStatusObserver</b><br/><small>Status Mapping</small>"]
        mailObs["<b>OrderMailObserver</b><br/><small>Email Triggers</small>"]
    end

    subgraph "Models"
        order[("Order<br/><small>Eloquent</small>")]
        printfulOrder[("PrintfulOrder<br/><small>Eloquent</small>")]
    end

    subgraph "External APIs"
        printful["<b>Printful</b>"]
        stripe["<b>Stripe</b>"]
        openai["<b>OpenAI</b>"]
    end

    orderCtrl -->|"manages"| orderSvc
    cartOrderCtrl -->|"manages"| orderSvc
    stripeCtrl -->|"confirms"| orderSvc

    orderSvc -->|"vendor ops"| printfulSvc
    printfulSvc -->|"API calls"| printfulClient
    printfulClient -->|"REST"| printful

    orderSvc -->|"dispatches"| finishJob
    orderCtrl -->|"dispatches"| syncJob
    finishJob -->|"batch"| thankYouJob

    orderSvc -->|"creates"| order
    printfulSvc -->|"creates"| printfulOrder
    order -.->|"morphTo"| printfulOrder

    statusObs -->|"updates"| order
    mailObs -->|"sends emails"| order

    orderCtrl -->|"refunds"| stripe
    thankYouJob -->|"generates"| openai

    classDef controller fill:#e3b341,stroke:#b8860b,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef queue fill:#a371f7,stroke:#8957e5,color:#fff
    classDef observer fill:#f0883e,stroke:#d18616,color:#000

    class orderCtrl,cartOrderCtrl,stripeCtrl controller
    class orderSvc,printfulSvc,printfulClient service
    class order,printfulOrder model
    class printful,stripe,openai external
    class finishJob,syncJob,thankYouJob queue
    class statusObs,mailObs observer`;
}
