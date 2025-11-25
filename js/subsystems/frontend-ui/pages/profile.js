// ============================================================
// Profile Page - Component Architecture
// ============================================================

import { registerView, registerClickableNodes } from '../../../core/registry.js';
import { appConfig } from '../../../config.js';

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

    profileVue --> updatePassword
    profileVue --> updatePersonalInfo

    updatePassword --> useUser
    updatePersonalInfo --> useUser

    useUser --> authApi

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
    generator: generateDiagram,
    data
});

if (appConfig.showCodeLevel) {
    registerClickableNodes('page-profile', {
        'useUser': 'store-useUser-code'
    });
}
