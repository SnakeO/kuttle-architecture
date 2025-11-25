// ============================================================
// ImageBlurHashService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'ImageBlurHashService',
    filePath: 'app/Services/Image/ImageBlurHashService.php',
    dependencies: ['kornrunner/Blurhash', 'Intervention/Image'],
    methods: [
        { name: 'encodeBlurHash', params: 'WorkingImage $workingImage', returns: 'string', description: 'Generate blurhash string (~0.15s for 1792x1024)' },
        { name: 'decodeBlurHash', params: 'string $blurHash, int $width, int $height', returns: 'Image', description: 'Generate blurhash preview (~1.25s for 1792x1024)' }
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
    class Blurhash {
        <<library>>
        +encode()
        +decode()
    }
    class InterventionImage {
        <<library>>
        +resize()
        +blur()
    }
    ${data.className} --> Blurhash : encode/decode
    ${data.className} --> InterventionImage : image manipulation`;
}

registerView('image-blurhash-service-code', {
    level: 4,
    parentId: 'image-processing',
    title: 'ImageBlurHashService Class',
    description: 'Generate and decode blurhash placeholders for progressive image loading.',
    keyInsights: [
        'Encoding: scales down 15x, extracts RGB pixels, 9x9 Fourier components',
        'Decoding: scales down 20x for compute, reconstructs, applies blur, scales up',
        'Performance: Encode ~0.15s, Decode ~1.25s per 1792x1024',
        'Uses kornrunner/blurhash PHP library',
        'Enables progressive image loading in UI'
    ],
    generator: generateDiagram,
    data
});
