// ============================================================
// Infrastructure - Diagram Generator
// Laravel Vapor AWS Resources
// ============================================================

export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'request-flow': {
        label: 'HTTP Request Flow',
        nodes: ['user', 'cloudfront', 'apiGateway', 'webLambda', 'rdsProxy', 'rds', 'redis'],
        edges: ['user->cloudfront', 'cloudfront->apiGateway', 'apiGateway->webLambda', 'webLambda->rdsProxy', 'rdsProxy->rds', 'webLambda->redis']
    },
    'queue-flow': {
        label: 'Queue Processing',
        nodes: ['webLambda', 'sqs', 'queueLambda', 'rdsProxy', 'rds'],
        edges: ['webLambda->sqs', 'sqs->queueLambda', 'queueLambda->rdsProxy', 'rdsProxy->rds']
    },
    'scheduled-flow': {
        label: 'Scheduled Jobs',
        nodes: ['eventbridge', 'cliLambda', 'rdsProxy', 'rds'],
        edges: ['eventbridge->cliLambda', 'cliLambda->rdsProxy', 'rdsProxy->rds']
    },
    'static-assets': {
        label: 'Static Assets',
        nodes: ['user', 'cloudfront', 's3Assets'],
        edges: ['user->cloudfront', 'cloudfront->s3Assets']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Client"
        user(("<b>User</b>"))
    end

    subgraph "Edge Layer"
        cloudfront["<b>CloudFront</b><br/><small>CDN + SSL</small>"]
        apiGateway["<b>API Gateway</b><br/><small>HTTP Routing</small>"]
    end

    subgraph "Compute (Lambda)"
        webLambda["<b>Web Lambda</b><br/><small>HTTP Requests</small>"]
        queueLambda["<b>Queue Lambda</b><br/><small>Job Processing</small>"]
        cliLambda["<b>CLI Lambda</b><br/><small>Artisan Commands</small>"]
    end

    subgraph "Storage"
        s3Assets["<b>S3 Assets</b><br/><small>JS/CSS/Images</small>"]
        s3Deploy["<b>S3 Deployments</b><br/><small>Code Artifacts</small>"]
    end

    subgraph "Data Layer"
        rdsProxy["<b>RDS Proxy</b><br/><small>Connection Pool</small>"]
        rds[("<b>RDS MySQL</b><br/><small>Database</small>")]
        redis["<b>ElastiCache</b><br/><small>Redis Cache</small>"]
    end

    subgraph "Messaging"
        sqs["<b>SQS</b><br/><small>Job Queues</small>"]
        eventbridge["<b>EventBridge</b><br/><small>Scheduler</small>"]
    end

    subgraph "Network"
        vpc["<b>VPC</b><br/><small>Private Network</small>"]
        nat["<b>NAT Gateway</b><br/><small>Outbound Internet</small>"]
    end

    subgraph "Monitoring"
        cloudwatch["<b>CloudWatch</b><br/><small>Logs & Metrics</small>"]
    end

    %% Request Flow
    user -->|"HTTPS"| cloudfront
    cloudfront -->|"static"| s3Assets
    cloudfront -->|"dynamic"| apiGateway
    apiGateway -->|"invoke"| webLambda

    %% Lambda to Data
    webLambda -->|"query"| rdsProxy
    webLambda -->|"cache"| redis
    queueLambda -->|"query"| rdsProxy
    cliLambda -->|"query"| rdsProxy
    rdsProxy -->|"pool"| rds

    %% Queue Processing
    webLambda -->|"dispatch"| sqs
    sqs -->|"trigger"| queueLambda

    %% Scheduled Jobs
    eventbridge -->|"cron"| cliLambda

    %% Network
    webLambda --> vpc
    queueLambda --> vpc
    cliLambda --> vpc
    vpc --> nat

    %% Monitoring
    webLambda -.->|"logs"| cloudwatch
    queueLambda -.->|"logs"| cloudwatch
    cliLambda -.->|"logs"| cloudwatch

    %% Deployment
    s3Deploy -.->|"deploy"| webLambda
    s3Deploy -.->|"deploy"| queueLambda
    s3Deploy -.->|"deploy"| cliLambda

    classDef user fill:#fff,stroke:#333,color:#000
    classDef edge fill:#ff9900,stroke:#cc7a00,color:#fff
    classDef compute fill:#ff9900,stroke:#cc7a00,color:#fff
    classDef storage fill:#3b48cc,stroke:#2d3a9e,color:#fff
    classDef data fill:#3b48cc,stroke:#2d3a9e,color:#fff
    classDef messaging fill:#ff4f8b,stroke:#cc3f6f,color:#fff
    classDef network fill:#8c4fff,stroke:#7040cc,color:#fff
    classDef monitoring fill:#759c00,stroke:#5e7d00,color:#fff

    class user user
    class cloudfront,apiGateway edge
    class webLambda,queueLambda,cliLambda compute
    class s3Assets,s3Deploy storage
    class rdsProxy,rds,redis data
    class sqs,eventbridge messaging
    class vpc,nat network
    class cloudwatch monitoring`;
}
