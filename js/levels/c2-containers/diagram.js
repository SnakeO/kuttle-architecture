// ============================================================
// C2 Containers - Diagram Generator
// ============================================================

export function generateDiagram() {
    return `graph TB
    subgraph "Client Layer"
        frontend["<b>Web Frontend</b><br/><small>Nuxt 3 / Vue 3</small><br/><small>SPA on Cloudflare</small>"]
    end

    subgraph "MugmeBro API System"
        api["<b>Web API</b><br/><small>Laravel / Sanctum</small><br/><small>RESTful API</small>"]

        subgraph "Data Stores"
            mysql[("MySQL<br/><small>Primary Database</small>")]
            redis[("Redis<br/><small>Cache & Queue</small>")]
            s3[("S3<br/><small>File Storage</small>")]
        end

        subgraph "Background Processing"
            queue["<b>Queue Worker</b><br/><small>Laravel Horizon</small>"]
        end

        subgraph "Real-time"
            pusher["<b>Pusher</b><br/><small>WebSocket</small>"]
        end
    end

    frontend -->|"REST API"| api
    frontend -->|"WebSocket"| pusher
    api -->|"reads/writes"| mysql
    api -->|"caches"| redis
    api -->|"stores files"| s3
    api -->|"dispatches jobs"| queue
    api -->|"broadcasts"| pusher
    queue -->|"updates"| mysql
    queue -->|"locks"| redis

    classDef container fill:#3fb950,stroke:#238636,color:#fff
    classDef frontend fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef database fill:#bc8cff,stroke:#8957e5,color:#fff
    classDef queueStyle fill:#f0883e,stroke:#d47616,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class api container
    class frontend frontend
    class mysql,redis,s3 database
    class queue queueStyle
    class pusher external`;
}
