// ============================================================
// apiService - C4 Code Level View
// ============================================================

import { registerView } from '../../../../core/registry.js';

const data = {
    className: 'apiService',
    filePath: 'src/services/apiService.js',
    dependencies: ['httpService', 'useUser'],
    methods: [
        { name: 'get', params: 'url, params', returns: 'Promise<Response>', description: 'GET request with Bearer token' },
        { name: 'post', params: 'url, data', returns: 'Promise<Response>', description: 'POST request with Bearer token' },
        { name: 'put', params: 'url, data', returns: 'Promise<Response>', description: 'PUT request with Bearer token' },
        { name: 'delete', params: 'url', returns: 'Promise<Response>', description: 'DELETE request with Bearer token' },
        { name: 'setToken', params: 'token', returns: 'void', description: 'Set Bearer token for requests' },
        { name: 'refreshToken', params: '', returns: 'Promise<void>', description: 'Refresh expired token on 401' }
    ]
};

function generateDiagram() {
    const methodLines = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class apiService {
        <<Service>>
        -accessToken: string
${methodLines}
    }

    class httpService {
        <<dependency>>
        +get(url, params) Response
        +post(url, data) Response
    }
    class useUser {
        <<dependency>>
        +user: Object
    }

    apiService --> httpService : wraps
    apiService --> useUser : reads token`;
}

registerView('service-apiService-code', {
    level: 4,
    parentId: 'frontend-ui',
    title: 'apiService',
    description: 'HTTP service wrapper that adds Bearer token authentication to all requests.',
    keyInsights: [
        'Wraps httpService with Bearer token authentication',
        'Automatically adds Authorization header to requests',
        'Handles 401 responses by refreshing token',
        'Used by all authenticated API calls',
        'Token sourced from useUser store'
    ],
    generator: generateDiagram,
    data
});
