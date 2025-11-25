// ============================================================
// useUser Store - C4 Code Level View
// ============================================================

import { registerView } from '../../../../core/registry.js';

const data = {
    className: 'useUser',
    filePath: 'src/store/useUser.js',
    dependencies: ['userService'],
    state: [
        { name: 'user', type: 'Object|null', description: 'Current user data with access_token' },
        { name: 'onUserReadyCallbacks', type: 'Function[]', description: 'Callbacks awaiting user load' }
    ],
    getters: [
        { name: 'userIsLoggedIn', returns: 'boolean', description: 'True if authenticated (not guest)' },
        { name: 'userIsSuperAdmin', returns: 'boolean', description: 'True if user has SuperAdmin role' },
        { name: 'useUserBus', returns: 'EventBus', description: 'Event bus for user events' }
    ],
    actions: [
        { name: 'checkIfUserExists', params: 'email', returns: 'Promise<boolean>', description: 'Check if email is registered' },
        { name: 'loginUser', params: 'email, password', returns: 'Promise<boolean>', description: 'Authenticate user' },
        { name: 'registerUser', params: 'name, email, password, ...', returns: 'Promise<boolean>', description: 'Register new user' },
        { name: 'loadUser', params: 'createIfNoLocalUserFound', returns: 'Promise<void>', description: 'Load user from cache or create guest' },
        { name: 'reloadUser', params: '', returns: 'Promise<void>', description: 'Refresh user data from API' },
        { name: 'cacheUser', params: 'user', returns: 'Promise<void>', description: 'Cache user data locally' },
        { name: 'whenUserIsReady', params: 'callback', returns: 'void', description: 'Execute callback when user loaded' }
    ]
};

function generateDiagram() {
    const stateLines = data.state.map(s =>
        `        -${s.name}: ${s.type}`
    ).join('\n');

    const getterLines = data.getters.map(g =>
        `        +${g.name}() ${g.returns}`
    ).join('\n');

    const actionLines = data.actions.map(a =>
        `        +${a.name}(${a.params}) ${a.returns}`
    ).join('\n');

    return `classDiagram
    class useUser {
        <<Pinia Store>>
${stateLines}
${getterLines}
${actionLines}
    }

    class userService {
        <<dependency>>
        +loginUser(email, password) User
        +registerUser(...) User
        +loadUser(create) User
        +cacheUser(user) void
    }

    useUser --> userService : delegates`;
}

registerView('store-useUser-code', {
    level: 4,
    parentId: 'page-profile',
    title: 'useUser Store',
    description: 'Pinia store managing user authentication, session, and profile data.',
    keyInsights: [
        'Manages user state including access_token',
        'userIsLoggedIn checks for valid non-guest session',
        'loadUser() can create guest user if needed',
        'whenUserIsReady() provides callback pattern for async loading',
        'Emits user-logged-in event via event bus',
        'userService handles actual API calls and caching'
    ],
    generator: generateDiagram,
    data
});
