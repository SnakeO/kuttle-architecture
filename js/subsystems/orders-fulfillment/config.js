// ============================================================
// Orders & Fulfillment Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Orders & Fulfillment',
    description: 'Order lifecycle from payment to Printful fulfillment.',
    keyInsights: [
        'Polymorphic vendor orders (Order → PrintfulOrder)',
        '10 order statuses: Draft → Working → Confirmed → Fulfilled',
        'Observer pattern: PrintfulOrderStatusObserver maps vendor status to Order status',
        'OrderMailObserver triggers emails on status changes (Confirmed, Fulfilled, Cancelled)',
        'AI-generated thank you notes via OpenAI Chat',
        'FinishWorkingOnOrderJob batch: thank you note + image upscaling',
        'Cancellation allowed only in Draft, Working, Confirmed states',
        'Automatic Stripe refund on cancellation',
        'SyncAllPrintfulOrdersJob polls orders not synced in 15+ minutes',
        'Printful rate limit handling with retry logic'
    ],
    erDiagram: `erDiagram
    Order ||--|| PrintfulOrder : vendor_order
    Order }o--|| Cart : belongs_to
    Cart ||--o{ CartItem : has
    PrintfulOrder ||--o{ TrackedShipment : has

    Order {
        id int PK
        vendor_order_type string
        vendor_order_id int FK
        cart_id int FK
        status enum
        thank_you_note text
        confirmed_at timestamp
    }
    PrintfulOrder {
        id int PK
        external_id string UK
        status enum
        synced_at timestamp
        data json
    }`,
    erTitle: 'Orders & Fulfillment Data Model',
    sequences: [
        {
            title: 'Create Order from Cart',
            description: 'Post-checkout flow from payment to order creation',
            diagram: `sequenceDiagram
    participant U as User
    participant S as Stripe
    participant C as StripeOrderConfirmationController
    participant CS as CartService
    participant J as FinishWorkingOnOrderJob

    U->>S: Complete payment
    S->>C: Redirect to confirmOrder
    C->>CS: onCartPaymentSuccess()
    CS->>CS: Order.status = Working
    CS->>J: Dispatch async job
    J->>J: Generate thank you note
    J->>J: Upscale product images
    J->>J: confirmVendorOrder()
    Note over J: Order.status = Confirmed`
        },
        {
            title: 'Confirm Order with Printful',
            description: 'Submit order to Printful for fulfillment',
            diagram: `sequenceDiagram
    participant J as FinishWorkingOnOrderJob
    participant OS as OrderService
    participant PS as PrintfulOrderService
    participant PF as Printful API
    participant OBS as Observers

    J->>OS: confirmVendorOrder()
    OS->>PS: confirmVendorOrder()
    PS->>PF: POST /orders/{id}/confirm
    PF-->>PS: Status = Pending
    PS->>PS: PrintfulOrder.status = Pending
    PS->>OBS: PrintfulOrder.save()
    OBS->>OBS: PrintfulOrderStatusObserver
    OBS->>OBS: Order.status = Confirmed
    OBS->>OBS: OrderMailObserver → OrderCreated email`
        },
        {
            title: 'Sync Order Status',
            description: 'Poll Printful for order status updates',
            diagram: `sequenceDiagram
    participant SCH as Scheduler
    participant SJ as SyncAllPrintfulOrdersJob
    participant PJ as SyncPrintfulOrderJob
    participant PS as PrintfulOrderService
    participant PF as Printful API
    participant OBS as Observers

    SCH->>SJ: Trigger scheduled job
    SJ->>SJ: Find orders synced_at > 15min
    loop Each PrintfulOrder
        SJ->>PJ: Dispatch
        PJ->>PS: syncVendorOrder()
        PS->>PF: GET /orders/{external_id}
        PF-->>PS: Current status
        PS->>OBS: PrintfulOrder.save()
        OBS->>OBS: Map to Order status
        alt Status = Fulfilled
            OBS->>OBS: Send OrderShipped email
        end
    end`
        },
        {
            title: 'Cancel Order Flow',
            description: 'Cancel order with refund and vendor cancellation',
            diagram: `sequenceDiagram
    participant U as User
    participant C as OrderController
    participant SS as StripeService
    participant PS as PrintfulOrderService
    participant PF as Printful API
    participant OBS as OrderMailObserver

    U->>C: DELETE /orders/{id}
    C->>C: Check canCancelOrder()
    C->>SS: refundPaymentForOrder()
    SS-->>C: Refund success
    C->>PS: cancelVendorOrder()
    PS->>PF: DELETE /orders/{external_id}
    PS->>PS: syncVendorOrder()
    Note over PS: PrintfulOrder.status = Canceled
    PS->>OBS: Order.status = Cancelled
    OBS->>OBS: Send OrderCancelled email`
        }
    ]
};
