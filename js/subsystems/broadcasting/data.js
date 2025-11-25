// ============================================================
// Broadcasting Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Base Classes
        { id: 'broadcastable-model', name: 'BroadcastableModel', type: 'model', description: 'Abstract base for broadcastable models', technology: 'Eloquent Model', filePath: 'app/Models/Broadcastable/BroadcastableModel.php' },

        // Events
        { id: 'broadcast-event-sync', name: 'BroadcastResourceEventSync', type: 'event', description: 'Synchronous broadcast', technology: 'Laravel Event', filePath: 'app/Events/Resource/BroadcastResourceEventSync.php' },
        { id: 'broadcast-event-async', name: 'BroadcastResourceEventAsync', type: 'event', description: 'Queued broadcast', technology: 'Laravel Event', filePath: 'app/Events/Resource/BroadcastResourceEventAsync.php' },

        // Observers
        { id: 'broadcast-observer', name: 'BroadcastResourceObserver', type: 'observer', description: 'Abstract CRUD observer', technology: 'Laravel Observer', filePath: 'app/Observers/Resource/BroadcastResourceObserver.php' },
        { id: 'product-broadcast-observer', name: 'ProducedProductBroadcastObserver', type: 'observer', description: 'Product-specific observer', technology: 'Laravel Observer', filePath: 'app/Observers/Resource/ProducedProductBroadcastResourceObserver.php' },

        // Services
        { id: 'dispatch-service', name: 'ResourceDispatchService', type: 'service', description: 'Payload validation and dispatch', technology: 'Laravel Service', filePath: 'app/Services/Resource/ResourceDispatchService.php' },

        // External
        { id: 'pusher-external', name: 'Pusher', type: 'external', description: 'WebSocket service', technology: 'Pusher SDK' }
    ],
    relationships: [
        { from: 'broadcastable-model', to: 'broadcast-observer', label: 'Triggers' },
        { from: 'broadcast-observer', to: 'dispatch-service', label: 'Calls' },
        { from: 'dispatch-service', to: 'broadcast-event-sync', label: 'Dispatches' },
        { from: 'dispatch-service', to: 'broadcast-event-async', label: 'Dispatches' },
        { from: 'broadcast-event-sync', to: 'pusher-external', label: 'Broadcasts to' },
        { from: 'broadcast-event-async', to: 'pusher-external', label: 'Broadcasts to' },
        { from: 'product-broadcast-observer', to: 'broadcast-observer', label: 'Extends' }
    ],
    nodeDetails: {
        'dispatch-service': {
            title: 'ResourceDispatchService',
            type: 'Service',
            description: 'Central service for dispatching broadcast events with 10KB payload validation.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Resource/ResourceDispatchService.php',
            maxPayloadSize: '10,240 bytes'
        },
        'broadcast-observer': {
            title: 'BroadcastResourceObserver',
            type: 'Observer',
            description: 'Abstract observer pattern for broadcasting CRUD operations on models.',
            technology: 'Laravel Observer',
            filePath: 'app/Observers/Resource/BroadcastResourceObserver.php',
            methods: ['created()', 'updated()', 'deleted()']
        }
    }
};
