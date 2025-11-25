// ============================================================
// buildApi - C4 Code Level View
// ============================================================

import { registerView } from '../../../../core/registry.js';

const data = {
    className: 'buildApi',
    filePath: 'src/api/buildApi.js',
    dependencies: ['apiService'],
    endpoints: [
        { name: 'build', method: 'POST', path: '/api/v1/make-printful-product', description: 'Start AI product generation' },
        { name: 'getTags', method: 'GET', path: '/api/v1/tags', description: 'Get available style tags' },
        { name: 'getProduct', method: 'GET', path: '/api/v1/produced-products/{id}', description: 'Get generated product' }
    ]
};

function generateDiagram() {
    const endpointLines = data.endpoints.map(e =>
        `        +${e.name}() ${e.method} ${e.path}`
    ).join('\n');

    return `classDiagram
    class buildApi {
        <<API Module>>
${endpointLines}
    }

    class apiService {
        <<dependency>>
        +post(url, data) Response
        +get(url) Response
    }

    class MugmeBroAPI {
        <<external>>
        /api/v1/make-printful-product
        /api/v1/tags
    }

    buildApi --> apiService : uses
    apiService --> MugmeBroAPI : HTTP`;
}

registerView('api-buildApi-code', {
    level: 4,
    parentId: 'page-builder',
    title: 'buildApi Module',
    description: 'API client module for product builder operations including AI generation.',
    keyInsights: [
        'build() initiates AI product generation with tags',
        'Returns products with broadcast_channel for WebSocket',
        'getTags() fetches available style tags for selection',
        'Generation is async - progress delivered via Pusher',
        'Product ready when is_ready_to_display is true'
    ],
    generator: generateDiagram,
    data
});
