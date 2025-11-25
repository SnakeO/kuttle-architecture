// ============================================================
// FinishProducingProductJob - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'FinishProducingProductJob',
    filePath: 'app/Jobs/Product/Make/FinishProducingProductJob.php',
    dependencies: ['MakeProducibleProductService', 'HandlesPrintfulRateLimitExceptionTrait'],
    properties: [
        { name: '$tries', type: 'int', value: '2', description: 'Maximum attempts' },
        { name: '$timeout', type: 'int', value: '300', description: 'Timeout in seconds' },
        { name: '$producingProduct', type: 'ProducedProduct', description: 'Product being created' }
    ],
    methods: [
        { name: 'handle', params: 'MakeProducibleProductService $service', returns: 'void', description: 'Execute DALL-E generation and finalization' },
        { name: 'failed', params: 'Throwable $exception', returns: 'void', description: 'Handle job failure, mark product as error' }
    ],
    traits: ['Dispatchable', 'Queueable', 'SerializesModels', 'HandlesPrintfulRateLimitExceptionTrait']
};

function generateDiagram() {
    const properties = data.properties.map(p =>
        `        -${p.name}: ${p.type}`
    ).join('\n');

    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<job>>
        -queue: openai-dalle
        -tries: 2
        -timeout: 300
${properties}
${methods}
    }
    class MakeProducibleProductService {
        <<service>>
        +finishCreatingProducedProduct()
    }
    class HandlesPrintfulRateLimitTrait {
        <<trait>>
        +handleRateLimitException()
    }
    class ProducedProduct {
        <<model>>
        +error: bool
        +save()
    }
    ${data.className} --> MakeProducibleProductService : calls
    ${data.className} --> HandlesPrintfulRateLimitTrait : uses
    ${data.className} --> ProducedProduct : updates on failure`;
}

registerView('finish-producing-product-job-code', {
    level: 4,
    parentId: 'async-jobs',
    title: 'FinishProducingProductJob Class',
    description: 'Async job for completing DALL-E image generation and product finalization.',
    keyInsights: [
        'Queue: openai-dalle (dedicated for DALL-E API calls)',
        'Max 2 attempts with 300 second timeout',
        'Uses HandlesPrintfulRateLimitExceptionTrait for rate limit handling',
        'On failure: marks product error=true, logs to Sentry and Slack',
        'Dispatched by MakeProducibleProductService when async=true',
        'Chains to GenerateDescriptionJob and FinishBuildingVariantJob'
    ],
    generator: generateDiagram,
    data
});
