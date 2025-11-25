// ============================================================
// User Management Subsystem - Configuration
// ============================================================

export const config = {
    title: 'User Management',
    description: 'Authentication, guest users, registration, and profile management.',
    keyInsights: [
        'Dual identity system: guest users (UUID-based) and registered users',
        'Guest-to-user conversion preserves carts and products',
        'Sanctum tokens cached indefinitely for performance',
        'SuperAdmin role bypasses all policy checks via BasePolicy',
        'UUID used for route binding instead of auto-increment ID',
        'Fortify handles auth scaffolding with custom responses',
        'Custom RedirectIfAuthenticated allows guest users to visit login',
        'Rate limiting: 5 login attempts per minute per email/IP'
    ],
    erDiagram: `erDiagram
    User ||--o{ Cart : owns
    User ||--o{ ProducedProduct : creates
    User ||--o{ PersonalAccessToken : has
    User }o--o{ Role : has

    User {
        uuid uuid PK
        string name
        string email UK
        boolean is_guest
        string password
        string ip_address
        datetime last_login_at
        datetime email_verified_at
        datetime deleted_at
    }
    PersonalAccessToken {
        id int PK
        tokenable_id int FK
        string name
        string token UK
        datetime expires_at
        datetime last_used_at
    }
    Role {
        id int PK
        string name UK
        string guard_name
    }`,
    erTitle: 'User Management Data Model',
    sequences: [
        {
            title: 'Guest User Creation',
            description: 'Create anonymous guest session with UUID identifier',
            diagram: `sequenceDiagram
    participant U as Client
    participant C as GuestController
    participant M as User Model
    participant S as Sanctum

    U->>C: POST /guest/create
    C->>C: Generate UUID
    C->>M: Create user (is_guest=true)
    M->>M: Assign Customer role
    C->>S: Create access token
    S-->>C: Token
    C-->>U: GuestResource + token`
        },
        {
            title: 'Guest-to-User Login Conversion',
            description: 'When authenticated guest logs in as registered user, data is migrated',
            diagram: `sequenceDiagram
    participant U as Client
    participant F as Fortify
    participant AS as AuthService
    participant GS as GuestService
    participant DB as Database

    U->>F: POST /login (email, password)
    F->>AS: authenticateRequest()
    AS->>DB: Find user by email
    AS->>AS: Validate password
    Note over AS: User authenticated
    AS->>AS: Check if request has guest session
    AS->>GS: transferOwnershipToUserAndDelete()
    GS->>DB: Transfer carts
    GS->>DB: Transfer products
    GS->>DB: Soft delete guest
    AS-->>F: Authenticated User
    F-->>U: UserResource + token`
        },
        {
            title: 'User Registration',
            description: 'New user registration with optional newsletter signup',
            diagram: `sequenceDiagram
    participant U as Client
    participant F as Fortify
    participant A as CreateNewUser
    participant N as NewsletterService
    participant DB as Database

    U->>F: POST /register
    F->>A: create(input)
    A->>A: Validate name, email, password
    A->>DB: Create User (is_guest=false)
    F->>F: Login user
    alt Newsletter opt-in
        F->>N: signupEmail()
    end
    F-->>U: UserResource + token`
        },
        {
            title: 'Password Reset Flow',
            description: 'Request and complete password reset via email',
            diagram: `sequenceDiagram
    participant U as Client
    participant F as ForgotPasswordController
    participant R as ResetPasswordController
    participant M as Mail
    participant DB as Database

    U->>F: POST /forgot-password
    F->>DB: Find user by email
    F->>M: Send reset link
    M-->>U: Email with token
    Note over U: User clicks link
    U->>R: POST /reset-password
    R->>R: Validate token
    R->>DB: Update password
    R-->>U: Success redirect`
        }
    ]
};
