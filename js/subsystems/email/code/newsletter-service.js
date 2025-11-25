// ============================================================
// NewsletterService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'NewsletterService',
    filePath: 'app/Services/Newsletter/NewsletterService.php',
    dependencies: ['MailerLite SDK', 'NewsletterSignup model'],
    methods: [
        { name: 'signupEmailForUser', params: 'string $email, ?User $user', returns: 'NewsletterSignup', description: 'Subscribe email to MailerLite and create local record' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class MailerLiteAPI {
        <<external>>
        +createOrUpdate(email)
        +returns: external_id
    }
    class NewsletterSignup {
        <<model>>
        +email: string
        +user_id: bigint
        +external_id: string
        +is_subscribed: bool
        +subscribed_at: timestamp
    }
    class User {
        <<model>>
        +id
        +email
    }
    ${data.className} --> MailerLiteAPI : subscribes
    ${data.className} --> NewsletterSignup : creates/updates
    NewsletterSignup --> User : belongsTo`;
}

registerView('newsletter-service-code', {
    level: 4,
    parentId: 'email',
    title: 'NewsletterService Class',
    description: 'Handles newsletter subscriptions via MailerLite integration.',
    keyInsights: [
        'Uses MailerLite SDK (mailerlite/mailerlite-php)',
        'Creates or updates subscriber in MailerLite',
        'Maps external_id from MailerLite to local record',
        'Supports both authenticated users and guest signups',
        'Tracks subscription status with timestamps',
        'Separates marketing (MailerLite) from transactional (SMTP) emails'
    ],
    generator: generateDiagram,
    data
});
