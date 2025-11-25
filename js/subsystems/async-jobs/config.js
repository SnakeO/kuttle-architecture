// ============================================================
// Async Jobs Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Async Jobs',
    description: 'Background job processing with Redis queues and job batching.',
    keyInsights: [
        'Redis queue driver with 8 specialized queue channels',
        'QueueNames enum: default, build-variant, printful-api, order-sync, openai-chat, openai-dalle, clipdrop, scout',
        'Job batching via Bus::batch() for order finalization',
        'HandlesPrintfulRateLimitTrait: exponential backoff for API rate limits',
        'LimitMaxQueuedJobsTrait: Redis-based job uniqueness',
        'Retry policies: 2 attempts for product jobs, 30 for Printful sync',
        'Timeouts: 120-300 seconds depending on job type',
        'Audit jobs run every 10 minutes for stuck orders/products',
        'Failed jobs stored in failed_jobs table with UUID',
        'Slack alerts for critical failures and stale resources'
    ],
    sequences: [
        {
            title: 'Product Creation Pipeline',
            description: 'Async flow from product initiation to completion',
            diagram: `sequenceDiagram
    participant U as User
    participant S as MakeProducibleProductService
    participant Q as Redis Queue
    participant FP as FinishProducingProductJob
    participant GD as GenerateDescriptionJob
    participant FB as FinishBuildingVariantJob
    participant D as DALL-E
    participant C as OpenAI Chat

    U->>S: createProduct(async=true)
    S->>Q: dispatch(FinishProducingProductJob)
    S-->>U: Return ProducingProduct

    Q->>FP: Process (openai-dalle queue)
    FP->>D: Generate image
    D-->>FP: Image URL
    FP->>Q: dispatch(GenerateDescriptionJob)
    FP->>Q: dispatch(FinishBuildingVariantJob)

    Q->>GD: Process (openai-chat queue)
    GD->>C: Generate description
    C-->>GD: Text

    Q->>FB: Process (build-variant queue)
    FB->>FB: Generate mockups
    FB->>FB: WebSocket broadcast`
        },
        {
            title: 'Order Finalization Batch',
            description: 'Parallel job processing with Bus::batch',
            diagram: `sequenceDiagram
    participant O as OrderService
    participant Q as Redis Queue
    participant FW as FinishWorkingOnOrderJob
    participant B as Bus::batch
    participant TY as AddThankYouNoteJob
    participant UP as UpscaleImageJob
    participant P as Printful

    O->>Q: dispatch(FinishWorkingOnOrderJob)
    Q->>FW: Process (default queue)

    FW->>B: Create batch
    B->>Q: AddThankYouNoteJob
    B->>Q: UpscaleImageJob (per product)

    par Parallel Execution
        Q->>TY: Process (printful-api queue)
        TY->>P: Add thank you note
    and
        Q->>UP: Process (clipdrop queue)
        UP->>UP: Upscale images
    end

    B->>B: finally() callback
    B->>O: Confirm order with vendor`
        },
        {
            title: 'Printful Sync Flow',
            description: 'Batch synchronization of orders',
            diagram: `sequenceDiagram
    participant K as Task Scheduler
    participant SA as SyncAllPrintfulOrdersJob
    participant DB as Database
    participant Q as Redis Queue
    participant SO as SyncPrintfulOrderJob
    participant P as Printful API

    K->>SA: Twice daily
    SA->>DB: Query orders (not synced in 15min)
    DB-->>SA: Orders list

    loop Each Order
        SA->>Q: dispatch(SyncPrintfulOrderJob)
    end

    Q->>SO: Process (order-sync queue)
    SO->>P: GET /orders/{id}

    alt Rate Limited
        P-->>SO: 429 Too Many Requests
        SO->>SO: HandlesPrintfulRateLimitTrait
        SO->>Q: Release with delay
    else Success
        P-->>SO: Order data
        SO->>DB: Update order status
    end`
        },
        {
            title: 'Audit & Alert Flow',
            description: 'Scheduled sanity checks with Slack alerts',
            diagram: `sequenceDiagram
    participant K as Task Scheduler
    participant AO as AuditOrderStatusJob
    participant AP as AuditStaleProductsJob
    participant DB as Database
    participant S as Slack

    K->>AO: Every 10 minutes
    AO->>DB: Query orders stuck in Working > 10min

    alt Stuck Orders Found
        AO->>S: Log::channel('slack')->critical()
        S-->>S: Alert: "Orders stuck in Working"
    end

    K->>AP: Every 10 minutes
    AP->>DB: Query products stuck in build > 10min

    alt Stale Products Found
        AP->>DB: Mark as error state
        AP->>S: Log::channel('slack')->critical()
        S-->>S: Alert: "Stale producing products"
    end`
        }
    ]
};
