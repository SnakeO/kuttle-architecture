// ============================================================
// Broadcasting Subsystem - Diagram Generator
// ============================================================

export function generateDiagram() {
    return `graph TB
    subgraph "Models"
        broadcastModel["<b>BroadcastableModel</b><br/><small>Abstract Base</small>"]
        producedProduct["<b>ProducedProduct</b><br/><small>extends BroadcastableModel</small>"]
    end

    subgraph "Observers"
        baseObs["<b>BroadcastResourceObserver</b><br/><small>Abstract CRUD</small>"]
        productObs["<b>ProducedProductBroadcastObserver</b><br/><small>Product-specific</small>"]
    end

    subgraph "Services"
        dispatchSvc["<b>ResourceDispatchService</b><br/><small>10KB Validation</small>"]
    end

    subgraph "Events"
        syncEvent["<b>BroadcastResourceEventSync</b><br/><small>ShouldBroadcastNow</small>"]
        asyncEvent["<b>BroadcastResourceEventAsync</b><br/><small>ShouldBroadcast</small>"]
    end

    subgraph "External"
        pusher["<b>Pusher</b><br/><small>WebSocket</small>"]
    end

    producedProduct -->|"extends"| broadcastModel
    broadcastModel -->|"boot() registers"| baseObs
    productObs -->|"extends"| baseObs
    baseObs -->|"CRUD events"| dispatchSvc
    dispatchSvc -->|"sync dispatch"| syncEvent
    dispatchSvc -->|"async dispatch"| asyncEvent
    syncEvent -->|"broadcasts"| pusher
    asyncEvent -->|"queued broadcast"| pusher

    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef observer fill:#f0883e,stroke:#d18616,color:#000
    classDef event fill:#a371f7,stroke:#8957e5,color:#fff

    class broadcastModel,producedProduct model
    class dispatchSvc service
    class pusher external
    class baseObs,productObs observer
    class syncEvent,asyncEvent event`;
}
