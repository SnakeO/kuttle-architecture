import { C4_DATA } from './data.js';

// ============================================================
// Mermaid Diagram Generation
// ============================================================

export function generateSystemContextDiagram() {
    const data = C4_DATA.systemContext;
    let diagram = `graph TB
    subgraph Actors
        customer(("<b>Customer</b>"))
        admin(("<b>Admin</b>"))
    end

    subgraph "MugmeBro System"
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

    customer -->|"shops, creates"| api
    admin -->|"manages"| api
    api -->|"charges"| stripe
    api -->|"fulfills"| printful
    api -->|"generates"| openai
    api -->|"stores images"| cloudinary
    api -->|"indexes"| algolia
    api -->|"broadcasts"| pusher
    api -->|"sends emails"| mailerlite

    classDef person fill:#56d4dd,stroke:#3ba8b0,color:#000
    classDef system fill:#3fb950,stroke:#238636,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class customer,admin person
    class api system
    class stripe,printful,openai,cloudinary,algolia,pusher,mailerlite external`;

    return diagram;
}

export function generateContainerDiagram() {
    return `graph TB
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

    api -->|"reads/writes"| mysql
    api -->|"caches"| redis
    api -->|"stores files"| s3
    api -->|"dispatches jobs"| queue
    api -->|"broadcasts"| pusher
    queue -->|"updates"| mysql
    queue -->|"locks"| redis

    classDef container fill:#3fb950,stroke:#238636,color:#fff
    classDef database fill:#bc8cff,stroke:#8957e5,color:#fff
    classDef queueStyle fill:#f0883e,stroke:#d47616,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class api container
    class mysql,redis,s3 database
    class queue queueStyle
    class pusher external`;
}

export function generateWebApiComponentsDiagram() {
    return `graph TB
    subgraph "Web API Subsystems"
        shopping["<b>Shopping & Checkout</b><br/><small>Cart, Payments, Orders</small><br/><small>IMPLEMENTED</small>"]
        users["<b>User Management</b><br/><small>Auth, Profiles</small><br/><small>placeholder</small>"]
        products["<b>Product Creation</b><br/><small>Build → Produce → Release</small><br/><small>placeholder</small>"]
        orders["<b>Orders & Fulfillment</b><br/><small>Order Lifecycle</small><br/><small>placeholder</small>"]
        images["<b>Image Processing</b><br/><small>AI Generation, CDN</small><br/><small>placeholder</small>"]
        search["<b>Search & Discovery</b><br/><small>Algolia</small><br/><small>placeholder</small>"]
        broadcast["<b>Broadcasting</b><br/><small>Real-time Events</small><br/><small>placeholder</small>"]
        jobs["<b>Async Jobs</b><br/><small>Background Tasks</small><br/><small>placeholder</small>"]
        email["<b>Email</b><br/><small>Notifications</small><br/><small>placeholder</small>"]
    end

    shopping -->|"creates"| orders
    products -->|"generates"| images
    products -->|"lists in"| shopping
    orders -->|"notifies via"| email

    classDef implemented fill:#3fb950,stroke:#238636,color:#fff
    classDef placeholder fill:#30363d,stroke:#6e7681,color:#8b949e

    class shopping implemented
    class users,products,orders,images,search,broadcast,jobs,email placeholder`;
}

export function generateShoppingCheckoutDiagram() {
    return `graph TB
    subgraph "Controllers"
        cartCtrl["<b>CartController</b><br/><small>Cart CRUD, Shipping</small>"]
        itemCtrl["<b>CartItemController</b><br/><small>Add/Update Items</small>"]
        checkoutCtrl["<b>CheckoutController</b><br/><small>Success/Cancel</small>"]
    end

    subgraph "Services"
        cartSvc["<b>CartService</b><br/><small>Cart Logic, Totals</small>"]
        stripeSvc["<b>StripeService</b><br/><small>Payment Processing</small>"]
        couponSvc["<b>CouponService</b><br/><small>Discount Validation</small>"]
        printfulSvc["<b>PrintfulCheckoutService</b><br/><small>Shipping Rates</small>"]
    end

    subgraph "Models"
        cart[("Cart<br/><small>Eloquent</small>")]
        cartItem[("CartItem<br/><small>Eloquent</small>")]
    end

    subgraph "External APIs"
        stripe["<b>Stripe</b>"]
        printful["<b>Printful</b>"]
    end

    cartCtrl -->|"delegates"| cartSvc
    itemCtrl -->|"delegates"| cartSvc
    checkoutCtrl -->|"delegates"| cartSvc
    cartSvc -->|"creates session"| stripeSvc
    cartSvc -->|"validates"| couponSvc
    cartSvc -->|"gets rates"| printfulSvc
    cartSvc -->|"manages"| cart
    cartSvc -->|"manages"| cartItem
    stripeSvc -->|"API calls"| stripe
    printfulSvc -->|"API calls"| printful

    classDef controller fill:#e3b341,stroke:#b8860b,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff

    class cartCtrl,itemCtrl,checkoutCtrl controller
    class cartSvc,stripeSvc,couponSvc,printfulSvc service
    class cart,cartItem model
    class stripe,printful external`;
}

export function generateCodeDiagram(serviceId) {
    const service = C4_DATA.code[serviceId];
    if (!service) return '';

    let methods = service.methods.map((m, i) =>
        `    +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    let deps = service.dependencies.map(d => {
        const depName = d.replace(/[^a-zA-Z]/g, '');
        return `    class ${depName} {\n        <<dependency>>\n    }\n    ${service.className} --> ${depName}`;
    }).join('\n');

    return `classDiagram
    class ${service.className} {
        <<service>>
${methods}
    }
${deps}`;
}
