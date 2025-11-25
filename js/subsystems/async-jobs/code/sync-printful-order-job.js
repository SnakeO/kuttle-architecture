// ============================================================
// SyncPrintfulOrderJob - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'SyncPrintfulOrderJob',
    filePath: 'app/Jobs/Sync/SyncPrintfulOrderJob.php',
    dependencies: ['PrintfulOrderService', 'HandlesPrintfulRateLimitExceptionTrait'],
    properties: [
        { name: '$printfulOrder', type: 'PrintfulOrder', description: 'Order to sync' }
    ],
    methods: [
        { name: 'handle', params: 'PrintfulOrderService $service', returns: 'void', description: 'Sync order status from Printful API' },
        { name: 'failed', params: 'Throwable $exception', returns: 'void', description: 'Handle sync failure' }
    ],
    traits: ['Dispatchable', 'Queueable', 'SerializesModels', 'HandlesPrintfulRateLimitExceptionTrait']
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<job>>
        -queue: order-sync
${methods}
    }
    class SyncAllPrintfulOrdersJob {
        <<dispatcher>>
        +handle()
    }
    class PrintfulOrderService {
        <<service>>
        +syncOrder()
    }
    class PrintfulAPI {
        <<external>>
        +GET /orders/{id}
    }
    class HandlesPrintfulRateLimitTrait {
        <<trait>>
        +handleRateLimitException() bool
    }
    SyncAllPrintfulOrdersJob --> ${data.className} : dispatches
    ${data.className} --> PrintfulOrderService : calls
    ${data.className} --> HandlesPrintfulRateLimitTrait : uses
    PrintfulOrderService --> PrintfulAPI : fetches`;
}

registerView('sync-printful-order-job-code', {
    level: 4,
    parentId: 'async-jobs',
    title: 'SyncPrintfulOrderJob Class',
    description: 'Syncs individual Printful order status and metadata.',
    keyInsights: [
        'Queue: order-sync (dedicated for order synchronization)',
        'Dispatched by SyncAllPrintfulOrdersJob (runs twice daily)',
        'Only syncs orders not updated in last 15 minutes',
        'Excludes Draft, Canceled, and Archived orders',
        'Rate limit handling with exponential backoff',
        'Updates local order status from Printful API response'
    ],
    generator: generateDiagram,
    data
});
