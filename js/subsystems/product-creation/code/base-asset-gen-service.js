// ============================================================
// BaseAssetGenService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'BaseAssetGenService',
    filePath: 'app/Services/Product/Make/AssetGen/BaseAssetGenService.php',
    dependencies: ['OpenAiService', 'ImageService', 'MockupGeneratorService', 'ProducedProductImageService', 'BuiltVariantImageService'],
    methods: [
        { name: 'sanitizeDescription', params: 'string $description', returns: 'string', description: 'Remove copyright/sensitive content via OpenAI' },
        { name: 'sanitizeTags', params: 'array $tags', returns: 'array', description: 'Clean tags via OpenAI' },
        { name: 'generateMockupAssetGroupForBuiltVariant', params: 'BuiltVariant $variant', returns: 'GeneratedMockupResultGroup', description: 'Generate mockups via Printful with concurrent downloads' },
        { name: 'generateSavedImageForProducedProductWithDescription', params: 'ProducedProduct $product, string $description, Skin $skin, string $key', returns: 'SavedImage', description: 'Generate DALL-E image from description' },
        { name: 'generateSavedImageForProducedProductWithTags', params: 'ProducedProduct $product, array $tags, Skin $skin, string $key', returns: 'SavedImage', description: 'Generate DALL-E image from tags' },
        { name: 'getMockupGeneratorService', params: '', returns: 'BasePrintfulMockupGenService', description: 'ABSTRACT: Get product-specific mockup generator' },
        { name: 'getRequiredDallEImageSize', params: '', returns: 'DallEImageSize', description: 'ABSTRACT: Get image dimensions (Landscape/Portrait)' },
        { name: 'generateImageDescription', params: 'string $description, Skin $skin', returns: 'string', description: 'ABSTRACT: Massage prompt for DALL-E' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params.split(',')[0] || ''}) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<abstract>>
${methods}
    }
    class MugAssetGenService {
        <<concrete>>
        +getMockupGeneratorService()
        +getRequiredDallEImageSize() Landscape
    }
    class LeggingsAssetGenService {
        <<concrete>>
        +getMockupGeneratorService()
        +getRequiredDallEImageSize() Portrait
        +generateBaseSavedImageForAssetGenServiceFromProducedProduct()
    }
    class BoxerBriefsAssetGenService {
        <<concrete>>
        +getMockupGeneratorService()
        +getRequiredDallEImageSize() Landscape
    }
    class OpenAiService {
        <<dependency>>
        +generateImage()
        +chat()
    }
    ${data.className} <|-- MugAssetGenService
    ${data.className} <|-- LeggingsAssetGenService
    ${data.className} <|-- BoxerBriefsAssetGenService
    ${data.className} --> OpenAiService : uses`;
}

registerView('base-asset-gen-service-code', {
    level: 4,
    parentId: 'product-creation',
    title: 'BaseAssetGenService Class',
    description: 'Abstract base class for product-specific image generation with DALL-E and Printful mockups.',
    keyInsights: [
        'Strategy pattern: subclasses implement product-specific logic',
        'MugAssetGenService: Landscape images, asymmetric-lively-cartoon prompt',
        'LeggingsAssetGenService: Portrait images with 2x1 tiling and overlays',
        'BoxerBriefsAssetGenService: Landscape with blur effects and wrapping',
        'sanitizeDescription() uses OpenAI to remove copyrighted content',
        'Concurrent mockup downloads via Http::pool()',
        'Skin system customizes prompts per theme'
    ],
    generator: generateDiagram,
    data
});
