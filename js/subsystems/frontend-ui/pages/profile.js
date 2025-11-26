// ============================================================
// Profile Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'auth-flow': {
        label: 'Auth Flow',
        nodes: ['updatePassword', 'updatePersonalInfo', 'useUser', 'authApi'],
        edges: ['updatePassword->useUser', 'updatePersonalInfo->useUser', 'useUser->authApi']
    }
};

const data = {
    pageName: 'Profile Page',
    filePath: 'pages/profile/index.vue',
    components: [
        { id: 'update-password-form', name: 'UpdatePasswordForm', description: 'Password change form', filePath: 'pages/profile/updatePasswordForm.vue' },
        { id: 'update-personal-info-form', name: 'UpdatePersonalInformationForm', description: 'Profile info form', filePath: 'pages/profile/updatePersonalInformationForm.vue' }
    ],
    stores: [
        { id: 'use-user', name: 'useUser', description: 'User profile state' }
    ],
    apis: [
        { id: 'auth-api', name: 'authApi', description: 'Profile updates' }
    ]
};

function generateDiagram() {
    return `graph TB
    subgraph page["Profile Page"]
        profileVue["<b>pages/profile/index.vue</b><br/><small>Account Settings</small>"]
    end

    subgraph components["Vue Components"]
        updatePassword["<b>UpdatePasswordForm</b><br/><small>Change Password</small>"]
        updatePersonalInfo["<b>UpdatePersonalInformationForm</b><br/><small>Edit Profile</small>"]
    end

    subgraph stores["Pinia Stores"]
        useUser["<b>useUser</b>"]
    end

    subgraph api["API Layer"]
        authApi["<b>authApi</b>"]
    end

    profileVue -->|"renders"| updatePassword
    profileVue -->|"renders"| updatePersonalInfo

    updatePassword -->|"change pwd"| useUser
    updatePersonalInfo -->|"update profile"| useUser

    useUser -->|"auth ops"| authApi

    classDef page fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef component fill:#10b981,stroke:#059669,color:#fff
    classDef store fill:#8b5cf6,stroke:#7c3aed,color:#fff
    classDef api fill:#f59e0b,stroke:#d97706,color:#fff

    class profileVue page
    class updatePassword,updatePersonalInfo component
    class useUser store
    class authApi api`;
}

registerView('page-profile', {
    level: 3.5,
    parentId: 'frontend-ui',
    title: 'Profile Page',
    description: 'User account settings including personal information and password management.',
    keyInsights: [
        'UpdatePersonalInformationForm allows editing name, email, etc.',
        'UpdatePasswordForm handles secure password changes',
        'All changes persist through useUser store to authApi',
        'Requires authentication to access'
    ],
    flows: flows,
    sequences: [
        {
            title: 'Update Personal Info',
            description: 'User updates their profile information',
            diagram: `sequenceDiagram
    participant U as User
    participant UPI as UpdatePersonalInformationForm
    participant S as useUser
    participant A as authApi
    participant API as MugmeBro API

    U->>UPI: Edit name/email
    UPI->>UPI: Validate input
    U->>UPI: Click "Save"
    UPI->>S: updateProfile(data)
    S->>A: PUT /user/profile
    A->>API: Update profile
    alt Success
        API-->>A: Updated user
        A-->>S: Store user data
        S-->>UPI: Show success
        UPI-->>U: Display toast
    else Validation error
        API-->>A: Error response
        A-->>S: Set errors
        S-->>UPI: Show errors
        UPI-->>U: Display field errors
    end`
        },
        {
            title: 'Change Password',
            description: 'User securely changes their password',
            diagram: `sequenceDiagram
    participant U as User
    participant UPF as UpdatePasswordForm
    participant S as useUser
    participant A as authApi
    participant API as MugmeBro API

    U->>UPF: Enter current + new password
    UPF->>UPF: Validate match
    U->>UPF: Click "Update Password"
    UPF->>S: changePassword(current, new)
    S->>A: PUT /user/password
    A->>API: Verify & update
    alt Success
        API-->>A: Password updated
        A-->>S: Clear form
        S-->>UPF: Show success
        UPF-->>U: Display confirmation
    else Wrong password
        API-->>A: 422 error
        A-->>S: Set error
        S-->>UPF: Show error
        UPF-->>U: "Current password incorrect"
    end`
        }
    ],
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-profile', {
        'useUser': 'store-useUser-code'
    });
}
