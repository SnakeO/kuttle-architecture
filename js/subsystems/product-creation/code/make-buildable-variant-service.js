// ============================================================
// MakeBuildableVariantService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'MakeBuildableVariantService',
    filePath: 'app/Services/Product/Make/MakeBuildableVariantService.php',
    dependencies: ['BuiltVariantRepository', 'FinishBuildingVariantJob', 'AssetGenService', 'GeneratedMockup'],
    methods: [
        { name: 'createBuiltVariantForProducedProductAsync', params: 'BuildableVariantInterface $buildable, ProducedProduct $product, LoadType $loadType', returns: 'BuiltVariant', description: 'Async wrapper for variant creation' },
        { name: 'createBuiltVariantForProducedProduct', params: 'BuildableVariantInterface $buildable, ProducedProduct $product, LoadType $loadType, bool $async', returns: 'BuiltVariant', description: 'Create variant record and dispatch job or process sync' },
        { name: 'finishCreatingBuiltVariant', params: 'BuiltVariant $variant', returns: 'BuiltVariant', description: 'Generate variant image and mockups' },
        { name: 'finishCreatingVariantGroup', params: 'BuiltVariant $variant', returns: 'void', description: 'Create sibling variants for same product' },
        { name: 'createGeneratedMockupForBuiltVariant', params: 'BuiltVariant $variant', returns: 'GeneratedMockup', description: 'Generate and store mockup images' },
        { name: 'createLoadingMessagesFromMethod', params: 'BuildableVariantInterface $buildable, PromptMethod $method, array $options', returns: 'array', description: 'Generate UI loading messages' }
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
    class BuiltVariantRepository {
        <<repository>>
        +beginBuildingVariant()
    }
    class FinishBuildingVariantJob {
        <<job>>
        +handle()
    }
    class AssetGenService {
        <<service>>
        +generateSavedImageForBuiltVariant()
        +generateMockupAssetGroupForBuiltVariant()
    }
    class GeneratedMockup {
        <<model>>
        +images
        +ready
    }
    ${data.className} --> BuiltVariantRepository : creates records
    ${data.className} --> FinishBuildingVariantJob : dispatches
    ${data.className} --> AssetGenService : generates images
    ${data.className} --> GeneratedMockup : creates`;
}

registerView('make-buildable-variant-service-code', {
    level: 4,
    parentId: 'product-creation',
    title: 'MakeBuildableVariantService Class',
    description: 'Manages variant creation including image generation, sibling variants, and mockup generation.',
    keyInsights: [
        'BuiltVariantBase shared across sibling variants',
        'finishCreatingVariantGroup() prevents duplicate siblings via firstOrCreate()',
        'Mockup generation uses AssetGenService with Printful API',
        'AssetGenException caught and stored in result, doesnt fail job',
        'LoadType enum controls mockup loading behavior',
        'createLoadingMessagesFromMethod() generates UI sentences and imaginings'
    ],
    generator: generateDiagram,
    data
});
