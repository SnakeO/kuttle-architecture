// ============================================================
// PrintfulClientService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'PrintfulClientService',
    filePath: 'app/Services/Printful/Api/PrintfulClientService.php',
    dependencies: ['Http', 'PrintfulApiClient', 'PrintfulRateLimitException'],
    methods: [
        { name: 'getAuthenticatedHttpClient', params: '', returns: 'PendingRequest', description: 'Returns HTTP client with bearer token auth' },
        { name: 'checkRateLimit', params: 'ResponseInterface $response', returns: 'void', description: 'Throws PrintfulRateLimitException on rate limit headers' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class PrintfulApiClient {
        <<parent>>
    }
    class Http {
        <<facade>>
        +withToken()
        +baseUrl()
    }
    class PrintfulRateLimitException {
        <<exception>>
    }
    ${data.className} --|> PrintfulApiClient : extends
    ${data.className} --> Http : HTTP requests
    ${data.className} ..> PrintfulRateLimitException : throws`;
}

registerView('printful-client-service-code', {
    level: 4,
    parentId: 'orders-fulfillment',
    title: 'PrintfulClientService Class',
    description: 'Low-level Printful API client with authentication and rate limit handling.',
    keyInsights: [
        'Extends Printful SDK PrintfulApiClient',
        'Bearer token authentication via Authorization header',
        'Base URL: https://api.printful.com/',
        'Rate limit detection via response headers',
        'PrintfulRateLimitException triggers job retry with backoff',
        'Uses Laravel Http facade for requests'
    ],
    generator: generateDiagram,
    data
});
