// ============================================================
// MailContentService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'MailContentService',
    filePath: 'app/Services/Mail/MailContentService.php',
    dependencies: ['BuiltVariantImageService'],
    methods: [
        { name: 'getOrderCreatedContent', params: 'Order $order', returns: 'array', description: 'Prepare order confirmation data' },
        { name: 'getOrderShippedContent', params: 'Order $order', returns: 'array', description: 'Prepare shipped data with tracking' },
        { name: 'getOrderCancelledContent', params: 'Order $order', returns: 'array', description: 'Prepare cancellation data' }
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
    class BuiltVariantImageService {
        <<dependency>>
        +getMockupThumbnail()
    }
    class Order {
        <<model>>
        +cart
        +items
        +trackedShipments
    }
    class ContentArray {
        <<output>>
        +order
        +cart
        +products[]
        +recipient
        +orderDate
        +estimatedDelivery
        +trackedShipments[]
    }
    ${data.className} --> BuiltVariantImageService : gets images
    ${data.className} --> Order : reads
    ${data.className} --> ContentArray : returns`;
}

registerView('mail-content-service-code', {
    level: 4,
    parentId: 'email',
    title: 'MailContentService Class',
    description: 'Prepares comprehensive data for email templates.',
    keyInsights: [
        'Fetches product mockup thumbnails via BuiltVariantImageService',
        'Builds product array with images, names, quantities, prices',
        'Extracts recipient info (name, address) from order',
        'Calculates estimated delivery from shipping rate',
        'Shipped content extends created content with tracking info',
        'Tracking info includes: number, service, and tracking URL'
    ],
    generator: generateDiagram,
    data
});
