// ============================================================
// ResourceDispatchService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'ResourceDispatchService',
    filePath: 'app/Services/Resource/ResourceDispatchService.php',
    dependencies: ['BroadcastResourceEventSync', 'BroadcastResourceEventAsync', 'Log'],
    methods: [
        { name: 'onCreated', params: 'BroadcastableModelInterface $resource, array $broadcastData, string $eventPrefix, bool $async', returns: 'void', description: 'Dispatch create event' },
        { name: 'onUpdated', params: 'BroadcastableModelInterface $resource, array $broadcastData, string $eventPrefix, bool $async', returns: 'void', description: 'Dispatch update event' },
        { name: 'onDeleted', params: 'BroadcastableModelInterface $resource, string $eventPrefix, bool $async', returns: 'void', description: 'Dispatch delete event (empty payload)' },
        { name: 'canDispatch', params: 'mixed $data', returns: 'bool', description: 'Validate payload size <= 10KB' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class BroadcastResourceEventSync {
        <<event>>
        +ShouldBroadcastNow
    }
    class BroadcastResourceEventAsync {
        <<event>>
        +ShouldBroadcast
    }
    ${data.className} --> BroadcastResourceEventSync : sync
    ${data.className} --> BroadcastResourceEventAsync : async`;
}

registerView('resource-dispatch-service-code', {
    level: 4,
    parentId: 'broadcasting',
    title: 'ResourceDispatchService Class',
    description: 'Central service for dispatching broadcast events with payload validation.',
    keyInsights: [
        'Max payload size: 10,240 bytes (10 KB)',
        'JSON encoding with JSON_NUMERIC_CHECK | JSON_UNESCAPED_UNICODE',
        'Skips dispatch during unit tests',
        'Logs warning if payload exceeds limit',
        'Catches and logs exceptions (no propagation)',
        'Sync vs Async determined by $async parameter'
    ],
    generator: generateDiagram,
    data
});
