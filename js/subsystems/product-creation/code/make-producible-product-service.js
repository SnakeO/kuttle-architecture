// ============================================================
// MakeProducibleProductService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'MakeProducibleProductService',
    filePath: 'app/Services/Product/Make/MakeProducibleProductService.php',
    dependencies: ['MakeBuildableVariantService', 'FinishProducingProductJob', 'GenerateDescriptionForProducedProductJob', 'ProducedProduct'],
    methods: [
        { name: 'checkIfUserCanCreateNumProducts', params: 'User $user, int $requestedNum', returns: 'int', description: 'Enforce throttle limits (3 simultaneous, 12 unreleased, 24/day)' },
        { name: 'prepareToCreateProductAndVariantsFromMethod', params: 'User $user, Shop $shop, ...', returns: 'ProducedProduct', description: 'Main entry point for product creation' },
        { name: 'createFromPromptMethod', params: 'ProducibleProductInterface $producible, ...', returns: 'ProducedProduct', description: 'Create product record with options' },
        { name: 'finishCreatingProducedProduct', params: 'ProducedProduct $product', returns: 'ProducedProduct', description: 'Generate image and create variants' },
        { name: 'createVariantsForProducingProduct', params: 'ProducedProduct $product', returns: 'void', description: 'Create main and sibling variants' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }
    class MakeBuildableVariantService {
        <<dependency>>
        +createBuiltVariantForProducedProduct()
    }
    class FinishProducingProductJob {
        <<job>>
        +handle()
    }
    class ProducedProduct {
        <<model>>
        +prompt_options
        +build_options
        +images
    }
    ${data.className} --> MakeBuildableVariantService : creates variants
    ${data.className} --> FinishProducingProductJob : dispatches
    ${data.className} --> ProducedProduct : creates`;
}

registerView('make-producible-product-service-code', {
    level: 4,
    parentId: 'product-creation',
    title: 'MakeProducibleProductService Class',
    description: 'Orchestrates the entire product creation pipeline from request to finished product.',
    keyInsights: [
        'checkIfUserCanCreateNumProducts() enforces 3 throttle limits',
        'SuperAdmins bypass all creation limits',
        'Async mode: dispatches FinishProducingProductJob',
        'Sync mode: calls finishCreatingProducedProduct() directly',
        'Stores prompt_options (method, description/tags, sanitized)',
        'Stores build_options (variant class, IDs, quality, async flag)',
        'Dispatches GenerateDescriptionForProducedProductJob for metadata'
    ],
    generator: generateDiagram,
    data
});
