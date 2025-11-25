// ============================================================
// Shopping & Checkout Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Shopping & Checkout',
    description: 'Cart management, payment processing, and checkout flow components.',
    keyInsights: [
        'Cart persists across sessions via user_id or session token',
        'CartItem references BuiltVariant (specific product configuration)',
        'Coupons support: percentage, fixed amount, free shipping',
        'Stripe Checkout Session - redirect-based payment flow',
        'Printful API provides real-time shipping rates',
        'Order created in Draft status before payment',
        'Successful payment triggers FinishWorkingOnOrderJob',
        'Cart costs: subtotal, discount, shipping, shipping_discount, total'
    ],
    erDiagram: `erDiagram
    Cart ||--o{ CartItem : contains
    Cart ||--o| Checkout : has
    Cart }o--|| User : belongs_to
    CartItem }o--|| BuiltVariant : references
    Cart ||--o{ AppliedCoupon : has
    AppliedCoupon }o--|| Coupon : uses
    Checkout ||--o| Order : creates

    Cart {
        uuid uuid PK
        user_id int FK
        status enum
        shipping_address json
        cost_subtotal decimal
        cost_discount decimal
        cost_shipping decimal
        cost_total decimal
    }
    CartItem {
        id int PK
        cart_id int FK
        built_variant_id int FK
        quantity int
        retail_price decimal
    }
    Coupon {
        id int PK
        code string UK
        type enum
        discount_value decimal
        is_active bool
    }`,
    erTitle: 'Shopping & Checkout Data Model',
    sequences: [
        {
            title: 'Add Item to Cart',
            description: 'User adds a product variant to their shopping cart',
            diagram: `sequenceDiagram
    participant U as User
    participant C as CartItemController
    participant S as CartItemService
    participant DB as Database

    U->>C: POST /cart/{cart}/items
    C->>S: addCartItemFromBuiltVariant()
    S->>DB: Check variant availability
    S->>DB: Create/Update CartItem
    S-->>C: CartItem
    C-->>U: CartResource`
        },
        {
            title: 'Checkout Flow',
            description: 'User proceeds to payment via Stripe',
            diagram: `sequenceDiagram
    participant U as User
    participant C as CartController
    participant CS as CartService
    participant SS as StripeService
    participant St as Stripe

    U->>C: GET /cart/{cart}/checkout-url
    C->>CS: beginCheckoutSession()
    CS->>CS: validateItems()
    CS->>CS: calculateTotals()
    CS->>SS: createCheckoutSessionForCart()
    SS->>St: Create Checkout Session
    St-->>SS: Session with URL
    SS-->>CS: Session
    CS-->>C: Redirect URL
    C-->>U: { checkout_url }`
        },
        {
            title: 'Apply Coupon',
            description: 'User applies a discount code to their cart',
            diagram: `sequenceDiagram
    participant U as User
    participant C as CartCouponController
    participant CS as CouponService
    participant DB as Database

    U->>C: POST /cart/{cart}/coupons
    C->>CS: applyCouponToCart()
    CS->>DB: Find Coupon by code
    CS->>CS: validateCoupon()
    CS->>CS: calculateDiscount()
    CS->>DB: Create AppliedCoupon
    CS-->>C: AppliedCoupon
    C-->>U: CartResource`
        }
    ]
};
