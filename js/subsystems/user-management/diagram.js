// ============================================================
// User Management Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'register': {
        label: 'User Registration',
        nodes: ['registerCtrl', 'user'],
        edges: ['registerCtrl->user']
    },
    'login': {
        label: 'Login & Authentication',
        nodes: ['loginCtrl', 'authSvc', 'user', 'sanctum', 'fortify'],
        edges: ['loginCtrl->authSvc', 'authSvc->user', 'authSvc->sanctum', 'loginCtrl->fortify']
    },
    'guest-migration': {
        label: 'Guest to User Migration',
        nodes: ['guestCtrl', 'authSvc', 'guestSvc', 'user'],
        edges: ['guestCtrl->authSvc', 'authSvc->guestSvc', 'guestSvc->user']
    },
    'profile-update': {
        label: 'Profile Update',
        nodes: ['userCtrl', 'user', 'userPolicy'],
        edges: ['userCtrl->user', 'userCtrl->userPolicy']
    },
    'auth-middleware': {
        label: 'Auth Middleware',
        nodes: ['authMw', 'sanctum'],
        edges: ['authMw->sanctum']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Auth Controllers"
        loginCtrl["<b>LoginController</b><br/><small>Email Check, Login</small>"]
        registerCtrl["<b>RegisterController</b><br/><small>User Registration</small>"]
        guestCtrl["<b>GuestController</b><br/><small>Guest Create/Login</small>"]
        pwResetCtrl["<b>ForgotPasswordController</b><br/><small>Password Reset</small>"]
    end

    subgraph "User Controllers"
        userCtrl["<b>UserController</b><br/><small>Profile, Password</small>"]
    end

    subgraph "Services"
        authSvc["<b>AuthService</b><br/><small>Auth & Token Mgmt</small>"]
        guestSvc["<b>GuestService</b><br/><small>Guest Migration</small>"]
    end

    subgraph "Middleware"
        authMw["<b>Authenticate</b><br/><small>Route Protection</small>"]
        redirectMw["<b>RedirectIfAuthenticated</b><br/><small>Guest Route Guard</small>"]
    end

    subgraph "Authorization"
        userPolicy[("UserPolicy<br/><small>Access Rules</small>")]
    end

    subgraph "Models"
        user[("User<br/><small>Eloquent</small>")]
    end

    subgraph "External Packages"
        sanctum["<b>Sanctum</b><br/><small>API Tokens</small>"]
        fortify["<b>Fortify</b><br/><small>Auth Scaffolding</small>"]
        spatie["<b>Spatie</b><br/><small>Roles/Permissions</small>"]
    end

    loginCtrl -->|"authenticates"| authSvc
    guestCtrl -->|"creates/logins"| authSvc
    registerCtrl -->|"creates"| user
    userCtrl -->|"updates"| user
    userCtrl -->|"authorized by"| userPolicy

    authSvc -->|"migrates"| guestSvc
    authSvc -->|"manages"| user
    guestSvc -->|"transfers"| user

    authSvc -->|"tokens"| sanctum
    loginCtrl -->|"uses"| fortify
    user -->|"HasRoles"| spatie

    authMw -->|"validates"| sanctum

    classDef controller fill:#e3b341,stroke:#b8860b,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef middleware fill:#a371f7,stroke:#8957e5,color:#fff
    classDef policy fill:#f0883e,stroke:#d18616,color:#000

    class loginCtrl,registerCtrl,guestCtrl,userCtrl,pwResetCtrl controller
    class authSvc,guestSvc service
    class user model
    class sanctum,fortify,spatie external
    class authMw,redirectMw middleware
    class userPolicy policy`;
}
