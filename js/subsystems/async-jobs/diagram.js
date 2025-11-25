// ============================================================
// Async Jobs Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'product-generation': {
        label: 'Product Generation',
        nodes: ['finishProducing', 'redis', 'dalle'],
        edges: ['finishProducing->redis', 'finishProducing->dalle']
    },
    'description-gen': {
        label: 'Description Generation',
        nodes: ['generateDesc', 'redis', 'chat'],
        edges: ['generateDesc->redis', 'generateDesc->chat']
    },
    'image-upscale': {
        label: 'Image Upscaling',
        nodes: ['upscaleImage', 'redis', 'clipdrop'],
        edges: ['upscaleImage->redis', 'upscaleImage->clipdrop']
    },
    'order-sync': {
        label: 'Order Synchronization',
        nodes: ['syncAllOrders', 'syncOrder', 'printful', 'redis'],
        edges: ['syncAllOrders->syncOrder', 'syncOrder->redis', 'syncOrder->printful']
    },
    'order-processing': {
        label: 'Order Processing',
        nodes: ['finishOrder', 'thankYou', 'upscaleImage'],
        edges: ['finishOrder->thankYou', 'finishOrder->upscaleImage']
    },
    'audit': {
        label: 'System Audit',
        nodes: ['auditOrders', 'auditProducts', 'slack'],
        edges: ['auditOrders->slack', 'auditProducts->slack']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Queue Infrastructure"
        redis[("<b>Redis Queue</b><br/><small>Primary Driver</small>")]
        queueNames["<b>QueueNames Enum</b><br/><small>8 Queue Channels</small>"]
    end

    subgraph "Product Jobs"
        finishProducing["<b>FinishProducingProductJob</b><br/><small>openai-dalle queue</small>"]
        finishBuilding["<b>FinishBuildingVariantJob</b><br/><small>build-variant queue</small>"]
        generateDesc["<b>GenerateDescriptionJob</b><br/><small>openai-chat queue</small>"]
        upscaleImage["<b>UpscaleImageJob</b><br/><small>clipdrop queue</small>"]
    end

    subgraph "Order Jobs"
        finishOrder["<b>FinishWorkingOnOrderJob</b><br/><small>Bus::batch orchestrator</small>"]
        thankYou["<b>AddThankYouNoteJob</b><br/><small>Batchable</small>"]
    end

    subgraph "Sync Jobs"
        syncOrder["<b>SyncPrintfulOrderJob</b><br/><small>order-sync queue</small>"]
        syncAllOrders["<b>SyncAllPrintfulOrdersJob</b><br/><small>Dispatcher</small>"]
        syncProduct["<b>SyncPrintfulProductJob</b><br/><small>30 retries</small>"]
    end

    subgraph "Audit Jobs"
        auditOrders["<b>AuditOrderStatusJob</b><br/><small>Every 10 min</small>"]
        auditProducts["<b>AuditStaleProductsJob</b><br/><small>Every 10 min</small>"]
    end

    subgraph "Job Traits"
        rateLimitTrait["<b>HandlesPrintfulRateLimitTrait</b><br/><small>Retry with backoff</small>"]
        limitJobsTrait["<b>LimitMaxQueuedJobsTrait</b><br/><small>Redis uniqueness</small>"]
    end

    subgraph "External APIs"
        dalle["<b>OpenAI DALL-E</b><br/><small>Image Gen</small>"]
        chat["<b>OpenAI Chat</b><br/><small>Text Gen</small>"]
        clipdrop["<b>ClipDrop</b><br/><small>Upscaling</small>"]
        printful["<b>Printful API</b><br/><small>POD Service</small>"]
        slack["<b>Slack</b><br/><small>Alerts</small>"]
    end

    %% Queue connections
    finishProducing --> redis
    finishBuilding --> redis
    generateDesc --> redis
    upscaleImage --> redis
    syncOrder --> redis

    %% External API calls
    finishProducing -->|"generates"| dalle
    generateDesc -->|"generates"| chat
    upscaleImage -->|"upscales"| clipdrop
    syncOrder -->|"syncs"| printful
    syncProduct -->|"syncs"| printful

    %% Job orchestration
    finishOrder -->|"batches"| thankYou
    finishOrder -->|"batches"| upscaleImage
    syncAllOrders -->|"dispatches"| syncOrder

    %% Trait usage
    finishProducing -.->|"uses"| rateLimitTrait
    syncOrder -.->|"uses"| rateLimitTrait

    %% Audit alerts
    auditOrders -->|"alerts"| slack
    auditProducts -->|"alerts"| slack

    classDef queue fill:#a371f7,stroke:#8957e5,color:#fff
    classDef database fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000

    class finishProducing,finishBuilding,generateDesc,upscaleImage,finishOrder,thankYou,syncOrder,syncAllOrders,syncProduct,auditOrders,auditProducts queue
    class redis database
    class dalle,chat,clipdrop,printful,slack external
    class rateLimitTrait,limitJobsTrait service
    class queueNames model`;
}
