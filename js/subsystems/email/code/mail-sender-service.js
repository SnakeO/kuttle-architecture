// ============================================================
// MailSenderService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'MailSenderService',
    filePath: 'app/Services/Mail/MailSenderService.php',
    dependencies: ['OrderService', 'Mail facade', 'Log facade'],
    methods: [
        { name: 'sendOrderCreatedEmail', params: 'Order $order', returns: 'void', description: 'Queue OrderCreated mailable to customer' },
        { name: 'sendOrderShippedEmail', params: 'Order $order', returns: 'void', description: 'Queue OrderShipped mailable with tracking' },
        { name: 'sendOrderCancelledEmail', params: 'Order $order', returns: 'void', description: 'Queue OrderCancelled mailable' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class OrderService {
        <<dependency>>
        +getCustomerEmail(Order) string
    }
    class OrderCreated {
        <<mailable>>
        +ShouldQueue
    }
    class OrderShipped {
        <<mailable>>
        +ShouldQueue
    }
    class OrderCancelled {
        <<mailable>>
        +ShouldQueue
    }
    ${data.className} --> OrderService : gets email
    ${data.className} --> OrderCreated : queues
    ${data.className} --> OrderShipped : queues
    ${data.className} --> OrderCancelled : queues`;
}

registerView('mail-sender-service-code', {
    level: 4,
    parentId: 'email',
    title: 'MailSenderService Class',
    description: 'Central service for dispatching transactional order emails.',
    keyInsights: [
        'Uses Mail::to()->queue() for async sending',
        'Retrieves customer email via OrderService::getCustomerEmail()',
        'Handles both registered users and guest customers',
        'Logs critical errors if customer email cannot be found',
        'Called by OrderMailObserver on status changes'
    ],
    generator: generateDiagram,
    data
});
