// ============================================================
// User Management Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Controllers
        { id: 'login-controller', name: 'LoginController', type: 'controller', description: 'User login with email check', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Auth/LoginController.php' },
        { id: 'register-controller', name: 'RegisterController', type: 'controller', description: 'User registration', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Auth/RegisterController.php' },
        { id: 'guest-controller', name: 'GuestController', type: 'controller', description: 'Guest user creation and login', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Auth/GuestController.php' },
        { id: 'user-controller', name: 'UserController', type: 'controller', description: 'Profile and password updates', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/User/UserController.php' },
        { id: 'password-reset-controller', name: 'ForgotPasswordController', type: 'controller', description: 'Password reset emails', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/Auth/ForgotPasswordController.php' },

        // Services
        { id: 'auth-service', name: 'AuthService', type: 'service', description: 'Authentication and token management', technology: 'Laravel Service', filePath: 'app/Services/Auth/AuthService.php' },
        { id: 'guest-service', name: 'GuestService', type: 'service', description: 'Guest-to-user migration', technology: 'Laravel Service', filePath: 'app/Services/User/GuestService.php' },

        // Model
        { id: 'user-model', name: 'User', type: 'model', description: 'User with guest flag, UUID, roles', technology: 'Eloquent Model', filePath: 'app/Models/User.php' },

        // Middleware
        { id: 'authenticate-middleware', name: 'Authenticate', type: 'middleware', description: 'Route protection', technology: 'Laravel Middleware', filePath: 'app/Http/Middleware/Authenticate.php' },
        { id: 'redirect-middleware', name: 'RedirectIfAuthenticated', type: 'middleware', description: 'Guest route protection (allows guest users)', technology: 'Laravel Middleware', filePath: 'app/Http/Middleware/RedirectIfAuthenticated.php' },

        // Policy
        { id: 'user-policy', name: 'UserPolicy', type: 'policy', description: 'User authorization rules', technology: 'Laravel Policy', filePath: 'app/Policies/UserPolicy.php' },

        // External
        { id: 'sanctum-external', name: 'Laravel Sanctum', type: 'external', description: 'API token authentication', technology: 'Laravel Package' },
        { id: 'fortify-external', name: 'Laravel Fortify', type: 'external', description: 'Auth scaffolding', technology: 'Laravel Package' },
        { id: 'spatie-external', name: 'Spatie Permissions', type: 'external', description: 'Role-based access control', technology: 'Laravel Package' }
    ],
    relationships: [
        // Controller → Service
        { from: 'login-controller', to: 'auth-service', label: 'Authenticates via' },
        { from: 'guest-controller', to: 'auth-service', label: 'Gets tokens from' },
        { from: 'register-controller', to: 'user-model', label: 'Creates' },

        // Service relationships
        { from: 'auth-service', to: 'guest-service', label: 'Migrates guests via' },
        { from: 'auth-service', to: 'user-model', label: 'Manages' },
        { from: 'guest-service', to: 'user-model', label: 'Transfers ownership' },

        // External integrations
        { from: 'auth-service', to: 'sanctum-external', label: 'Token management' },
        { from: 'login-controller', to: 'fortify-external', label: 'Uses actions' },
        { from: 'user-model', to: 'spatie-external', label: 'HasRoles trait' },

        // Middleware
        { from: 'authenticate-middleware', to: 'sanctum-external', label: 'Validates tokens' },
        { from: 'user-controller', to: 'user-policy', label: 'Authorized by' }
    ],
    nodeDetails: {
        'guest-controller': {
            title: 'GuestController',
            type: 'Controller',
            description: 'Handles guest user lifecycle: creation, login, and logout. Guest users have UUID-based identification and can seamlessly migrate to registered users.',
            technology: 'Laravel Controller',
            filePath: 'app/Http/Controllers/Auth/GuestController.php',
            endpoints: [
                'POST /guest/create - Create new guest with UUID',
                'POST /guest/login - Login to existing guest session',
                'POST /logout - Logout and delete token'
            ]
        },
        'auth-service': {
            title: 'AuthService',
            type: 'Service',
            description: 'Core authentication service handling user verification, token management with caching, and seamless guest-to-user migration during login.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Auth/AuthService.php',
            dependencies: ['GuestService', 'Cache', 'Hash', 'PersonalAccessToken']
        },
        'guest-service': {
            title: 'GuestService',
            type: 'Service',
            description: 'Manages the migration of guest account data (carts, products) to registered user accounts when guests convert to real users.',
            technology: 'Laravel Service',
            filePath: 'app/Services/User/GuestService.php',
            dependencies: ['CartItemService', 'User']
        },
        'user-model': {
            title: 'User',
            type: 'Model',
            description: 'Eloquent model with dual identity support (guest/registered), Sanctum tokens, Spatie roles, and soft deletes. Uses UUID for route binding.',
            technology: 'Eloquent Model',
            filePath: 'app/Models/User.php',
            traits: ['HasApiTokens', 'HasRoles', 'SoftDeletes', 'Notifiable']
        },
        'user-policy': {
            title: 'UserPolicy',
            type: 'Policy',
            description: 'Authorization rules ensuring users can only manage their own accounts. Extends BasePolicy which grants SuperAdmin full access.',
            technology: 'Laravel Policy',
            filePath: 'app/Policies/UserPolicy.php',
            methods: ['canManageUsersProducedProducts', 'canUpdateUserPassword', 'canUpdateUserPersonalInfo', 'canViewUserOrders']
        }
    }
};
