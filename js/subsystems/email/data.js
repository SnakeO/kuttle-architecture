// ============================================================
// Email & Notifications Subsystem - Data
// ============================================================

export const data = {
    nodes: [
        // Observer
        { id: 'order-mail-observer', name: 'OrderMailObserver', type: 'observer', description: 'Triggers emails on order status change', technology: 'Laravel Observer', filePath: 'app/Observers/Order/OrderMailObserver.php' },

        // Mail Classes
        { id: 'order-created-mail', name: 'OrderCreated', type: 'model', description: 'Order confirmation email', technology: 'Laravel Mailable', filePath: 'app/Mail/OrderCreated.php' },
        { id: 'order-shipped-mail', name: 'OrderShipped', type: 'model', description: 'Shipment notification email', technology: 'Laravel Mailable', filePath: 'app/Mail/OrderShipped.php' },
        { id: 'order-cancelled-mail', name: 'OrderCancelled', type: 'model', description: 'Cancellation email', technology: 'Laravel Mailable', filePath: 'app/Mail/OrderCancelled.php' },

        // Services
        { id: 'mail-sender-svc', name: 'MailSenderService', type: 'service', description: 'Orchestrates email dispatch', technology: 'Laravel Service', filePath: 'app/Services/Mail/MailSenderService.php' },
        { id: 'mail-content-svc', name: 'MailContentService', type: 'service', description: 'Prepares email template data', technology: 'Laravel Service', filePath: 'app/Services/Mail/MailContentService.php' },
        { id: 'mjml-svc', name: 'MjmlService', type: 'service', description: 'MJML to HTML conversion', technology: 'Laravel Service', filePath: 'app/Services/Mail/MjmlService.php' },
        { id: 'newsletter-svc', name: 'NewsletterService', type: 'service', description: 'MailerLite integration', technology: 'Laravel Service', filePath: 'app/Services/Newsletter/NewsletterService.php' },

        // Base Class
        { id: 'mjml-mailable', name: 'Mjml\\Mailable', type: 'model', description: 'Custom MJML base mailable', technology: 'Laravel Mailable', filePath: 'app/Mail/Mjml/Mailable.php' },

        // Notifications
        { id: 'slack-notification', name: 'SlackFailedJobNotification', type: 'model', description: 'Failed job alerts', technology: 'Laravel Notification', filePath: 'app/Notifications/SlackFailedJobNotification.php' },

        // External
        { id: 'mjml-api', name: 'MJML API', type: 'external', description: 'Email template rendering', technology: 'External API' },
        { id: 'smtp', name: 'SMTP Provider', type: 'external', description: 'Email delivery', technology: 'Mailgun/Postmark/SES' },
        { id: 'mailerlite', name: 'MailerLite', type: 'external', description: 'Newsletter platform', technology: 'Marketing Email' },
        { id: 'slack-api', name: 'Slack', type: 'external', description: 'Alert channel', technology: 'External API' },

        // Queue
        { id: 'mail-queue', name: 'Mail Queue', type: 'queue', description: 'Async email processing', technology: 'Laravel Queue' }
    ],
    relationships: [
        // Observer triggers
        { from: 'order-mail-observer', to: 'mail-sender-svc', label: 'status change' },

        // Mail sender dispatches
        { from: 'mail-sender-svc', to: 'order-created-mail', label: 'Confirmed' },
        { from: 'mail-sender-svc', to: 'order-shipped-mail', label: 'Fulfilled' },
        { from: 'mail-sender-svc', to: 'order-cancelled-mail', label: 'Cancelled' },

        // Mail classes extend base
        { from: 'order-created-mail', to: 'mjml-mailable', label: 'extends' },
        { from: 'order-shipped-mail', to: 'mjml-mailable', label: 'extends' },
        { from: 'order-cancelled-mail', to: 'mjml-mailable', label: 'extends' },

        // Content service
        { from: 'order-created-mail', to: 'mail-content-svc', label: 'gets data' },
        { from: 'order-shipped-mail', to: 'mail-content-svc', label: 'gets data' },

        // MJML rendering
        { from: 'mjml-mailable', to: 'mjml-svc', label: 'renders' },
        { from: 'mjml-svc', to: 'mjml-api', label: 'converts' },

        // Queue
        { from: 'mail-sender-svc', to: 'mail-queue', label: 'queues' },
        { from: 'mail-queue', to: 'smtp', label: 'delivers' },

        // Newsletter
        { from: 'newsletter-svc', to: 'mailerlite', label: 'subscribes' },

        // Notifications
        { from: 'slack-notification', to: 'slack-api', label: 'alerts' }
    ],
    nodeDetails: {
        'mail-sender-svc': {
            title: 'MailSenderService',
            type: 'Service',
            description: 'Central service for queuing transactional emails to customers.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Mail/MailSenderService.php',
            dependencies: ['OrderService', 'Mail facade']
        },
        'mail-content-svc': {
            title: 'MailContentService',
            type: 'Service',
            description: 'Prepares data for email templates including products, shipping, and tracking info.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Mail/MailContentService.php',
            dependencies: ['BuiltVariantImageService']
        },
        'newsletter-svc': {
            title: 'NewsletterService',
            type: 'Service',
            description: 'Handles newsletter signups via MailerLite API integration.',
            technology: 'Laravel Service',
            filePath: 'app/Services/Newsletter/NewsletterService.php',
            dependencies: ['MailerLite SDK']
        }
    }
};
