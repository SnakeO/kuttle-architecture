// ============================================================
// C1 System Context - Diagram Generator
// ============================================================

export function generateDiagram() {
    return `graph TB
    subgraph Actors
        customer(("<b>Customer</b>"))
        admin(("<b>Admin</b>"))
    end

    subgraph "Client Applications"
        frontend["<b>Web Frontend</b><br/><small>Nuxt 3 / Vue 3</small><br/><small>SPA</small>"]
    end

    subgraph "Backend System"
        api["<b>MugmeBro API</b><br/><small>Laravel 10 / PHP 8.2</small><br/><small>E-commerce Platform</small>"]
    end

    subgraph "External Services"
        stripe["<b>Stripe</b><br/><small>Payments</small>"]
        printful["<b>Printful</b><br/><small>Fulfillment</small>"]
        openai["<b>OpenAI</b><br/><small>AI Generation</small>"]
        cloudinary["<b>Cloudinary</b><br/><small>Image CDN</small>"]
        algolia["<b>Algolia</b><br/><small>Search</small>"]
        pusher["<b>Pusher</b><br/><small>Real-time</small>"]
        mailerlite["<b>MailerLite</b><br/><small>Email</small>"]
    end

    customer -->|"uses"| frontend
    admin -->|"uses"| frontend
    frontend -->|"REST API"| api
    frontend -->|"WebSocket"| pusher
    api -->|"charges"| stripe
    api -->|"fulfills"| printful
    api -->|"generates"| openai
    api -->|"stores images"| cloudinary
    api -->|"indexes"| algolia
    api -->|"broadcasts"| pusher
    api -->|"sends emails"| mailerlite

    classDef person fill:#56d4dd,stroke:#3ba8b0,color:#000
    classDef system fill:#f778ba,stroke:#d45d94,color:#000
    classDef frontend fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class customer,admin person
    class api system
    class frontend frontend
    class stripe,printful,openai,cloudinary,algolia,pusher,mailerlite external`;
}
