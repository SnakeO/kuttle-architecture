// ============================================================
// Broadcasting Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Broadcasting',
    description: 'Real-time WebSocket updates via Pusher.',
    keyInsights: [
        'BroadcastableModel abstract base class auto-registers observers',
        'Observer pattern captures CRUD events automatically',
        'Sync vs Async dispatch: ShouldBroadcastNow vs ShouldBroadcast',
        '10KB payload size limit with validation',
        'Channel naming: {snake_case_model}-{hashId}',
        'Event naming: {prefix}.created or {prefix}.{action}.{id}',
        'HashIds for obfuscated public channel naming',
        'Resource transformer pattern ensures consistent data structure',
        'Graceful error handling with logging (no exception propagation)',
        'Unit tests skipped (canDispatch returns false)'
    ],
    sequences: [
        {
            title: 'Product Created Broadcast',
            description: 'Model creation triggers broadcast to connected clients',
            diagram: `sequenceDiagram
    participant M as ProducedProduct
    participant O as BroadcastResourceObserver
    participant S as ResourceDispatchService
    participant E as BroadcastResourceEventSync
    participant P as Pusher

    M->>M: save() triggers boot()
    M->>O: created(model)
    O->>O: getBroadcastResource()
    O->>S: onCreated(resource, data, prefix)
    S->>S: canDispatch() - check 10KB limit
    S->>E: new BroadcastResourceEventSync()
    E->>E: broadcastOn() - get channel
    E->>E: broadcastAs() - produced_product.created
    E->>P: ShouldBroadcastNow
    P-->>P: Channel: produced_product-{hashId}`
        },
        {
            title: 'Product Updated Broadcast',
            description: 'Model update with resource inclusions',
            diagram: `sequenceDiagram
    participant M as ProducedProduct
    participant O as ProducedProductBroadcastObserver
    participant R as ProducedProductResource
    participant S as ResourceDispatchService
    participant P as Pusher

    M->>O: updated(model)
    O->>R: make(model).setInclusions()
    R-->>O: Serialized with BuiltVariants, Mockups
    O->>S: onUpdated(resource, data, prefix)
    S->>S: JSON encode, check size
    alt Size <= 10KB
        S->>P: Dispatch event
        P-->>P: produced_product.updated.{id}
    else Size > 10KB
        S->>S: Log warning, skip dispatch
    end`
        }
    ]
};
