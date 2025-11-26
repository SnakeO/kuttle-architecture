// ============================================================
// Infrastructure - Configuration
// Laravel Vapor AWS Resources
// ============================================================

export const config = {
    title: 'Infrastructure',
    description: 'Laravel Vapor serverless infrastructure on AWS. Auto-scaling, zero server management.',
    keyInsights: [
        'Laravel Vapor deploys to AWS Lambda for serverless PHP execution',
        '3 Lambda functions: Web (HTTP), Queue (SQS), CLI (Artisan)',
        'CloudFront CDN + API Gateway handle all incoming requests',
        'VPC with public/private subnets isolates database and cache',
        'RDS Proxy enables efficient connection pooling for Lambda',
        'SQS queues process background jobs asynchronously',
        'EventBridge triggers scheduled tasks every minute',
        'S3 stores static assets and deployment artifacts'
    ]
};
