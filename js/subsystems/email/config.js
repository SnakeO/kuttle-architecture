// ============================================================
// Email & Notifications Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Email & Notifications',
    description: 'Transactional emails and marketing newsletter integration.',
    keyInsights: [
        'Transactional emails: OrderCreated, OrderShipped, OrderCancelled',
        'MJML templates for responsive email design',
        'Observer pattern: OrderMailObserver triggers on status change',
        'All emails implement ShouldQueue for async processing',
        'MailContentService prepares template data with product images',
        'MjmlService converts MJML to HTML via MJML API',
        'MailerLite integration for newsletter signups',
        'Dual format: HTML (MJML) + plain text fallback',
        'Customer email: prioritizes user email, falls back to Stripe checkout',
        'SlackFailedJobNotification for operational alerts'
    ],
    erDiagram: `erDiagram
    NewsletterSignup {
        bigint id PK
        string email
        bigint user_id FK
        string external_id "MailerLite ID"
        boolean is_subscribed
        timestamp subscribed_at
        timestamp unsubscribed_at
    }
    User ||--o| NewsletterSignup : has
    Order ||--|| OrderMail : triggers`,
    erTitle: 'Newsletter Data Model',
    sequences: [
        {
            title: 'Order Confirmation Email',
            description: 'Email flow when order status changes to Confirmed',
            diagram: `sequenceDiagram
    participant O as Order Model
    participant OB as OrderMailObserver
    participant MS as MailSenderService
    participant MC as MailContentService
    participant M as OrderCreated Mailable
    participant MJ as MjmlService
    participant API as MJML API
    participant Q as Mail Queue
    participant SMTP as SMTP Provider

    O->>O: status = Confirmed
    O->>OB: updated() event
    OB->>OB: Detect status change
    OB->>MS: sendOrderCreatedEmail(order)

    MS->>MC: getOrderCreatedContent(order)
    MC->>MC: Fetch products, images, recipient
    MC-->>MS: Template data array

    MS->>M: new OrderCreated(order, data)
    MS->>Q: Mail::to(email)->queue(mailable)

    Q->>M: Process queued job
    M->>M: build() with template
    M->>MJ: render(mjmlMarkup)
    MJ->>API: POST /v1/render
    API-->>MJ: HTML output
    MJ-->>M: Rendered HTML

    M->>SMTP: Send email
    SMTP-->>SMTP: Delivered to customer`
        },
        {
            title: 'Order Shipped Email',
            description: 'Email with tracking information',
            diagram: `sequenceDiagram
    participant O as Order Model
    participant OB as OrderMailObserver
    participant MS as MailSenderService
    participant MC as MailContentService
    participant BI as BuiltVariantImageService
    participant M as OrderShipped Mailable

    O->>OB: status = Fulfilled
    OB->>MS: sendOrderShippedEmail(order)

    MS->>MC: getOrderShippedContent(order)
    MC->>MC: getOrderCreatedContent() base
    MC->>MC: Add tracking shipments

    loop Each Product
        MC->>BI: getMockupThumbnail()
        BI-->>MC: Image URL
    end

    MC-->>MS: Data with tracking info
    Note over MC: Includes: tracking number,<br/>service, tracking URL

    MS->>M: new OrderShipped(order, data)
    M->>M: Subject: "Order Shipped"
    M->>M: Template: order-shipped-html`
        },
        {
            title: 'Newsletter Signup',
            description: 'MailerLite subscription flow',
            diagram: `sequenceDiagram
    participant U as User
    participant C as NewsletterSignupController
    participant NS as NewsletterService
    participant ML as MailerLite API
    participant DB as Database

    U->>C: POST /newsletter/signup
    C->>NS: signupEmailForUser(email, user)

    NS->>ML: createOrUpdate subscriber
    ML-->>NS: external_id

    NS->>DB: Create/Update NewsletterSignup
    Note over DB: email, user_id,<br/>external_id, is_subscribed

    NS-->>C: NewsletterSignup model
    C-->>U: Success response`
        }
    ]
};
