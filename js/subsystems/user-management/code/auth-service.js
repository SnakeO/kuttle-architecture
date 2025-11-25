// ============================================================
// AuthService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'AuthService',
    filePath: 'app/Services/Auth/AuthService.php',
    dependencies: ['GuestService', 'Cache', 'Hash', 'PersonalAccessToken'],
    methods: [
        { name: 'authenticateRequest', params: 'Request $request', returns: '?User', description: 'Validate credentials, migrate guest if needed' },
        { name: 'getUserAccessToken', params: 'User $user', returns: '?string', description: 'Get or create Sanctum token with caching' },
        { name: 'cacheKeyForToken', params: 'PersonalAccessToken $accessToken', returns: 'string', description: 'Generate cache key for token storage' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    const deps = data.dependencies.map(d => {
        const depName = d.replace(/[^a-zA-Z]/g, '');
        return `    class ${depName} {
        <<dependency>>
    }
    ${data.className} --> ${depName}`;
    }).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
${deps}`;
}

registerView('auth-service-code', {
    level: 4,
    parentId: 'user-management',
    title: 'AuthService Class',
    description: 'Core authentication service handling user verification, token management, and guest migration.',
    keyInsights: [
        'authenticateRequest() validates password and handles guest conversion',
        'Token caching: Cache::rememberForever() for plaintext tokens',
        'Guest detection: checks if authenticating user differs from request user',
        'Token naming: prefix "guest." or "user." based on is_guest flag',
        'Uses Hash::check() for password verification',
        'Delegates guest transfer to GuestService'
    ],
    generator: generateDiagram,
    data
});
