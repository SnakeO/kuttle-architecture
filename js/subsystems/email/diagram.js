// ============================================================
// Email & Notifications Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'order-confirmation': {
        label: 'Order Confirmation Email',
        nodes: ['observer', 'senderSvc', 'created', 'mjmlBase', 'mjmlSvc', 'mjmlApi', 'contentSvc', 'mailQueue', 'smtp'],
        edges: ['observer->senderSvc', 'senderSvc->created', 'created->mjmlBase', 'created->contentSvc', 'mjmlBase->mjmlSvc', 'mjmlSvc->mjmlApi', 'senderSvc->mailQueue', 'mailQueue->smtp']
    },
    'order-shipped': {
        label: 'Order Shipped Email',
        nodes: ['observer', 'senderSvc', 'shipped', 'contentSvc', 'mailQueue', 'smtp'],
        edges: ['observer->senderSvc', 'senderSvc->shipped', 'shipped->contentSvc', 'senderSvc->mailQueue', 'mailQueue->smtp']
    },
    'order-cancelled': {
        label: 'Order Cancelled Email',
        nodes: ['observer', 'senderSvc', 'cancelled', 'mailQueue', 'smtp'],
        edges: ['observer->senderSvc', 'senderSvc->cancelled', 'senderSvc->mailQueue', 'mailQueue->smtp']
    },
    'template-rendering': {
        label: 'Template Rendering',
        nodes: ['mjmlBase', 'mjmlSvc', 'mjmlApi'],
        edges: ['mjmlBase->mjmlSvc', 'mjmlSvc->mjmlApi']
    },
    'newsletter': {
        label: 'Newsletter',
        nodes: ['newsletterSvc', 'mailerlite'],
        edges: ['newsletterSvc->mailerlite']
    },
    'failed-alerts': {
        label: 'Failed Job Alerts',
        nodes: ['slackNotif', 'slack'],
        edges: ['slackNotif->slack']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Triggers"
        observer["<b>OrderMailObserver</b><br/><small>Status Change Detection</small>"]
    end

    subgraph "Mail Classes"
        created["<b>OrderCreated</b><br/><small>Confirmation</small>"]
        shipped["<b>OrderShipped</b><br/><small>Tracking Info</small>"]
        cancelled["<b>OrderCancelled</b><br/><small>Refund Notice</small>"]
        mjmlBase["<b>Mjml\\Mailable</b><br/><small>Base Class</small>"]
    end

    subgraph "Services"
        senderSvc["<b>MailSenderService</b><br/><small>Dispatch Orchestrator</small>"]
        contentSvc["<b>MailContentService</b><br/><small>Template Data</small>"]
        mjmlSvc["<b>MjmlService</b><br/><small>MJML to HTML</small>"]
        newsletterSvc["<b>NewsletterService</b><br/><small>MailerLite Integration</small>"]
    end

    subgraph "Notifications"
        slackNotif["<b>SlackFailedJobNotification</b><br/><small>Job Failure Alerts</small>"]
    end

    subgraph "External Services"
        mjmlApi["<b>MJML API</b><br/><small>Template Rendering</small>"]
        smtp["<b>SMTP Provider</b><br/><small>Mailgun/Postmark/SES</small>"]
        mailerlite["<b>MailerLite</b><br/><small>Marketing Email</small>"]
        slack["<b>Slack</b><br/><small>Alerts</small>"]
    end

    subgraph "Queue"
        mailQueue[["<b>Mail Queue</b><br/><small>ShouldQueue</small>"]]
    end

    observer -->|"Confirmed"| senderSvc
    observer -->|"Fulfilled"| senderSvc
    observer -->|"Cancelled"| senderSvc

    senderSvc -->|"queues"| created
    senderSvc -->|"queues"| shipped
    senderSvc -->|"queues"| cancelled

    created -->|"extends"| mjmlBase
    shipped -->|"extends"| mjmlBase
    cancelled -->|"extends"| mjmlBase

    created -->|"gets data"| contentSvc
    shipped -->|"gets data"| contentSvc

    mjmlBase -->|"renders"| mjmlSvc
    mjmlSvc -->|"converts"| mjmlApi

    senderSvc -->|"Mail::queue()"| mailQueue
    mailQueue -->|"delivers"| smtp

    newsletterSvc -->|"subscribes"| mailerlite
    slackNotif -->|"alerts"| slack

    classDef observer fill:#f0883e,stroke:#d18616,color:#000
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef queue fill:#a371f7,stroke:#8957e5,color:#fff

    class observer observer
    class created,shipped,cancelled,mjmlBase,slackNotif model
    class senderSvc,contentSvc,mjmlSvc,newsletterSvc service
    class mjmlApi,smtp,mailerlite,slack external
    class mailQueue queue`;
}
