// ============================================================
// Shopping & Checkout Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'add-to-cart': {
        label: 'Add to Cart',
        nodes: ['itemCtrl', 'cartSvc', 'cart', 'cartItem'],
        edges: ['itemCtrl->cartSvc', 'cartSvc->cart', 'cartSvc->cartItem']
    },
    'apply-discounts': {
        label: 'Apply Discounts',
        nodes: ['cartCtrl', 'cartSvc', 'couponSvc'],
        edges: ['cartCtrl->cartSvc', 'cartSvc->couponSvc']
    },
    'shipping-rates': {
        label: 'Get Shipping Rates',
        nodes: ['cartCtrl', 'cartSvc', 'printfulSvc', 'printful'],
        edges: ['cartCtrl->cartSvc', 'cartSvc->printfulSvc', 'printfulSvc->printful']
    },
    'checkout': {
        label: 'Checkout & Payment',
        nodes: ['checkoutCtrl', 'cartSvc', 'stripeSvc', 'stripe'],
        edges: ['checkoutCtrl->cartSvc', 'cartSvc->stripeSvc', 'stripeSvc->stripe']
    }
};

export function generateDiagram() {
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
