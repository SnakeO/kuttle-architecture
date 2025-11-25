// ============================================================
// ImageService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'ImageService',
    filePath: 'app/Services/Image/ImageService.php',
    dependencies: ['OpenAI', 'Cloudinary', 'Intervention/Image', 'S3 Storage', 'Cache'],
    methods: [
        { name: 'generateImage', params: 'string $description, DallEImageSize $imageSize, string $quality, bool $retrying', returns: 'string', description: 'Generate image via DALL-E with retry on content filter' },
        { name: 'saveImageDataToDir', params: 'string $imageData, string $directory, string $filename, string $extension', returns: 'SavedImage', description: 'Save base64 to S3 and return SavedImage VO' },
        { name: 'getImageDataFromUrl', params: 'string $imageUrl', returns: 'string', description: 'Fetch and cache image data (7-day TTL)' },
        { name: 'imageKitUrl', params: 'string $directory, string $filename, string $transformations', returns: 'string', description: 'Generate ImageKit CDN URL with transforms' },
        { name: 'cloudinaryUrl', params: 'string $directory, string $filename, string $transformations', returns: 'string', description: 'Generate Cloudinary delivery URL' }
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
    class OpenAI {
        <<external>>
        +images()
    }
    class Storage {
        <<facade>>
        +disk('s3')
    }
    class Cache {
        <<facade>>
        +remember()
    }
    ${data.className} --> OpenAI : DALL-E generation
    ${data.className} --> Storage : S3 storage
    ${data.className} --> Cache : 7-day caching`;
}

registerView('image-service-code', {
    level: 4,
    parentId: 'image-processing',
    title: 'ImageService Class',
    description: 'Central image orchestration for DALL-E generation, S3 storage, and CDN URL construction.',
    keyInsights: [
        'DALL-E 3 model with style: vivid, response: b64_json',
        'Content filter retry with prompt rewriting',
        'JPEG encoding at 95% quality to reduce filesize',
        'S3 path: imagined/{directory}/{filename}',
        '7-day cache TTL for image data URLs',
        'ImageKit transform format: tr:w-{width},h-{height}'
    ],
    generator: generateDiagram,
    data
});
