// ============================================================
// ImageUpscaleService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'ImageUpscaleService',
    filePath: 'app/Services/Image/ImageUpscaleService.php',
    dependencies: ['ClipDrop API', 'Intervention/Image', 'Http'],
    methods: [
        { name: 'upscaleImageFromBase64Data', params: 'string $b64ImageData, int $toWidth, int $toHeight', returns: 'string', description: 'Main entry point for upscaling' },
        { name: 'createUpscaleTaskFromBase64Data', params: 'string $b64ImageData, int $toWidth, int $toHeight', returns: 'string', description: 'Submit async task to ClipDrop' },
        { name: 'waitForUpscaleTaskCompletion', params: 'string $taskId', returns: 'void', description: 'Poll task status with exponential backoff' },
        { name: 'getImageFromUpscaleTask', params: 'string $taskId', returns: 'string', description: 'Retrieve upscaled image from result' }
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
    class ClipDropAPI {
        <<external>>
        POST /image-upscaling/v1/async-upscale
        GET /async-tasks/v1/task-status/{taskId}
        GET /async-tasks/v1/result/{taskId}
    }
    ${data.className} --> ClipDropAPI : async operations`;
}

registerView('image-upscale-service-code', {
    level: 4,
    parentId: 'image-processing',
    title: 'ImageUpscaleService Class',
    description: 'Handles image upscaling via ClipDrop API with async task management.',
    keyInsights: [
        'Async task submission to ClipDrop API',
        'Polling with exponential backoff (5s initial, 80% of ETA)',
        'Strategy: smooth for quality upscaling',
        'Preserves aspect ratio during upscaling',
        '600-second timeout per request',
        'x-api-key header authentication'
    ],
    generator: generateDiagram,
    data
});
