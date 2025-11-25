// ============================================================
// Orders & Fulfillment Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Controllers
        { id: 'order-controller', name: 'OrderController', type: 'controller', description: 'Order CRUD and cancellation', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Order/OrderController.php' },
        { id: 'cart-order-controller', name: 'CartOrderController', type: 'controller', description: 'Cart-based order operations', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Order/CartOrderController.php' },
        { id: 'stripe-confirm-controller', name: 'StripeOrderConfirmationController', type: 'controller', description: 'Checkout success/cancel handling', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Order/StripeOrderConfirmationController.php' },

        // Services
        { id: 'order-service', name: 'OrderService', type: 'service', description: 'Order business logic', technology: 'Laravel Service', filePath: 'app/Services/Order/OrderService.php' },
        { id: 'printful-order-service', name: 'PrintfulOrderService', type: 'service', description: 'Printful API order operations', technology: 'Laravel Service', filePath: 'app/Services/Order/PrintfulOrderService.php' },
        { id: 'printful-client-service', name: 'PrintfulClientService', type: 'service', description: 'Printful API client', technology: 'Laravel Service', filePath: 'app/Services/Printful/Api/PrintfulClientService.php' },

        // Models
        { id: 'order-model', name: 'Order', type: 'model', description: 'Order with vendor polymorphic', technology: 'Eloquent Model', filePath: 'app/Models/Checkout/Order/Order.php' },
        { id: 'printful-order-model', name: 'PrintfulOrder', type: 'model', description: 'Printful vendor order', technology: 'Eloquent Model', filePath: 'app/Models/Checkout/Order/PrintfulOrder.php' },

        // Jobs
        { id: 'sync-printful-job', name: 'SyncPrintfulOrderJob', type: 'queue', description: 'Sync order status from Printful', technology: 'Laravel Job', filePath: 'app/Jobs/Sync/SyncPrintfulOrderJob.php' },
        { id: 'finish-order-job', name: 'FinishWorkingOnOrderJob', type: 'queue', description: 'Post-payment order finalization', technology: 'Laravel Job', filePath: 'app/Jobs/Order/FinishWorkingOnOrderJob.php' },
        { id: 'thank-you-job', name: 'AddThankYouNoteToOrderJob', type: 'queue', description: 'Generate AI thank you note', technology: 'Laravel Job', filePath: 'app/Jobs/Order/FinishOrder/AddThankYouNoteToOrderJob.php' },

        // Observers
        { id: 'printful-status-observer', name: 'PrintfulOrderStatusObserver', type: 'observer', description: 'Map Printful status to Order status', technology: 'Laravel Observer', filePath: 'app/Observers/Order/PrintfulOrderStatusObserver.php' },
        { id: 'order-mail-observer', name: 'OrderMailObserver', type: 'observer', description: 'Send emails on status change', technology: 'Laravel Observer', filePath: 'app/Observers/Order/OrderMailObserver.php' },

        // External
        { id: 'printful-external', name: 'Printful API', type: 'external', description: 'Fulfillment provider', technology: 'REST API' },
        { id: 'stripe-external', name: 'Stripe', type: 'external', description: 'Payment processing', technology: 'Stripe SDK' },
        { id: 'openai-external', name: 'OpenAI Chat', type: 'external', description: 'Thank you note generation', technology: 'REST API' }
    ],
    relationships: [
        // Controller → Service
        { from: 'order-controller', to: 'order-service', label: 'Uses' },
        { from: 'cart-order-controller', to: 'order-service', label: 'Uses' },
        { from: 'stripe-confirm-controller', to: 'order-service', label: 'Confirms' },

        // Service → Service
        { from: 'order-service', to: 'printful-order-service', label: 'Creates vendor orders' },
        { from: 'printful-order-service', to: 'printful-client-service', label: 'API calls' },

        // Service → Jobs
        { from: 'order-service', to: 'finish-order-job', label: 'Dispatches' },
        { from: 'order-controller', to: 'sync-printful-job', label: 'Dispatches' },

        // Service → Model
        { from: 'order-service', to: 'order-model', label: 'Creates' },
        { from: 'printful-order-service', to: 'printful-order-model', label: 'Creates' },

        // Observer → Model
        { from: 'printful-status-observer', to: 'order-model', label: 'Updates status' },
        { from: 'order-mail-observer', to: 'order-model', label: 'Watches status' },

        // External
        { from: 'printful-client-service', to: 'printful-external', label: 'API calls' },
        { from: 'order-controller', to: 'stripe-external', label: 'Refunds' },
        { from: 'order-service', to: 'openai-external', label: 'Thank you notes' }
    ],
    nodeDetails: {
        'order-service': {
            title: 'OrderService',
            type: 'Service',
            description: 'Core order business logic including vendor order creation and AI-powered thank you note generation.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Order/OrderService.php',
            dependencies: ['PrintfulOrderService', 'StripeService', 'OpenAI']
        },
        'printful-order-service': {
            title: 'PrintfulOrderService',
            type: 'Service',
            description: 'Printful API integration for order creation, confirmation, sync, and cancellation.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Order/PrintfulOrderService.php',
            dependencies: ['PrintfulClientService', 'ShopRepository']
        },
        'order-model': {
            title: 'Order',
            type: 'Model',
            description: 'Order entity with polymorphic vendor_order relationship. Tracks status, thank you note, and confirmation timestamp.',
            technology: 'Eloquent Model',
            filePath: 'app/Models/Checkout/Order/Order.php',
            statuses: ['Draft', 'Working', 'Confirmed', 'Failed', 'Cancelled', 'Inprocess', 'Onhold', 'Partial', 'Fulfilled', 'Archived']
        },
        'finish-order-job': {
            title: 'FinishWorkingOnOrderJob',
            type: 'Job',
            description: 'Batch job that generates thank you note, upscales images, and confirms order with Printful.',
            technology: 'Laravel Job',
            filePath: 'app/Jobs/Order/FinishWorkingOnOrderJob.php',
            queue: 'default'
        }
    }
};
