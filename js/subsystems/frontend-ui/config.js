// ============================================================
// Frontend UI Subsystem - Configuration
// Page-centric view with user journey organization
// ============================================================

export const config = {
    title: 'Frontend UI - Pages',
    description: 'Nuxt 3 / Vue 3 single-page application organized by user journey. Click any page to drill into its component architecture.',
    keyInsights: [
        'Pages organized by user journey: Discovery, Creation, Shopping, Account, Admin',
        'Click any page node to drill into its Vue components and store dependencies',
        'Dynamic pages ([slug], [hash]) handle parameterized routes',
        'Cart & Checkout is a slide-over component, not a dedicated route',
        'Real-time updates via Pusher WebSocket on Builder and Order pages',
        'Admin pages require elevated permissions',
        'All pages share common Nav, Footer, and Auth modal components'
    ],
    sequences: [
        {
            title: 'Product Builder Flow',
            description: 'User creates a custom product using AI generation',
            diagram: `sequenceDiagram
    participant U as User
    participant B as Builder Page
    participant S as useBuilder Store
    participant A as buildApi
    participant API as MugmeBro API
    participant P as Pusher

    U->>B: Select product type & tags
    B->>S: setProductType(), addTag()
    U->>B: Click "Generate"
    B->>S: createProduct()
    S->>A: POST /make-printful-product
    A->>API: Create product request
    API-->>A: { id, status: 'processing' }
    A-->>S: Product created
    S-->>B: Show loading state

    Note over API,P: Async generation via DALL-E

    API->>P: Broadcast 'product.updated'
    P-->>S: WebSocket event
    S->>S: Update product state
    S-->>B: Show generated product
    B-->>U: Display result`
        },
        {
            title: 'Cart & Checkout Flow',
            description: 'User adds product to cart and completes checkout',
            diagram: `sequenceDiagram
    participant U as User
    participant C as Cart Page
    participant S as useCart Store
    participant A as cartApi
    participant API as MugmeBro API
    participant ST as Stripe

    U->>C: Add to cart
    C->>S: addItem(product)
    S->>A: POST /cart/items
    A->>API: Add item
    API-->>S: Updated cart

    U->>C: Proceed to checkout
    C->>S: setShippingAddress()
    S->>A: POST /cart/shipping-rates
    A->>API: Calculate shipping
    API-->>S: Shipping options

    U->>C: Select shipping & pay
    C->>S: checkout()
    S->>A: POST /checkout
    A->>API: Create Stripe session
    API->>ST: Create checkout session
    ST-->>API: Session URL
    API-->>S: Redirect URL
    S-->>C: Redirect to Stripe
    C-->>U: Stripe payment page`
        },
        {
            title: 'Authentication Flow',
            description: 'Guest user registers and becomes authenticated',
            diagram: `sequenceDiagram
    participant U as User
    participant M as Auth Modal
    participant A as useAuth Store
    participant US as useUser Store
    participant H as httpService
    participant AS as apiService
    participant API as MugmeBro API

    U->>M: Click "Sign Up"
    M->>A: openAuth('register')
    A-->>M: Show register form

    U->>M: Submit credentials
    M->>H: POST /register (CSRF)
    H->>API: Register request
    API-->>H: { user, token }
    H-->>US: setUser(user)
    H-->>AS: setToken(token)

    Note over US,AS: User now authenticated

    US->>AS: GET /user (Bearer)
    AS->>API: Fetch user data
    API-->>US: User profile
    US-->>M: Close modal
    M-->>U: Logged in state`
        }
    ]
};
