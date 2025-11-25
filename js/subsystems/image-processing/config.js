// ============================================================
// Image Processing Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Image Processing',
    description: 'AI image generation, upscaling, and CDN delivery pipeline.',
    keyInsights: [
        'DALL-E 3 generates images from description or tags',
        'Three image sizes: Square (1024x1024), Landscape (1792x1024), Portrait (1024x1792)',
        'ClipDrop async upscaling with exponential backoff polling',
        'BlurHash placeholders for progressive image loading',
        'Border removal doubles portrait height with mirrored content',
        'Multi-CDN: S3 (storage), ImageKit (transforms), Cloudinary (delivery)',
        '7-day image data caching for repeated access',
        'SavedImage ValueObject stores directory, filename, dimensions',
        'URL reconstruction on model retrieval via SavesImageUrlsTrait',
        'Product-specific overlay composition with position/rotation/opacity'
    ],
    sequences: [
        {
            title: 'Generate Image from Description',
            description: 'Create product image via DALL-E',
            diagram: `sequenceDiagram
    participant S as AssetGenService
    participant IS as ImageService
    participant AI as OpenAI DALL-E
    participant S3 as AWS S3

    S->>IS: generateImage(description, size, quality)
    IS->>AI: POST /images/generations
    AI-->>IS: Base64 image data
    IS->>IS: JPEG encode at 95% quality
    IS->>S3: PUT imagined/{directory}/{filename}
    IS-->>S: SavedImage ValueObject`
        },
        {
            title: 'Upscale Image (ClipDrop Async)',
            description: 'Async upscaling with task polling',
            diagram: `sequenceDiagram
    participant J as UpscaleJob
    participant US as ImageUpscaleService
    participant CD as ClipDrop API
    participant S3 as AWS S3

    J->>US: upscaleImageFromBase64Data()
    US->>CD: POST /image-upscaling/v1/async-upscale
    CD-->>US: taskId
    loop Poll status
        US->>CD: GET /async-tasks/v1/task-status/{taskId}
        CD-->>US: status, eta
    end
    US->>CD: GET /async-tasks/v1/result/{taskId}
    CD-->>US: downloadUrl
    US->>US: Download image
    US-->>J: Upscaled image data`
        },
        {
            title: 'Generate BlurHash Placeholder',
            description: 'Create progressive loading placeholder',
            diagram: `sequenceDiagram
    participant S as Service
    participant BH as ImageBlurHashService
    participant IMG as Intervention/Image

    S->>BH: encodeBlurHash(workingImage)
    BH->>IMG: Scale down 15x
    BH->>BH: Extract RGB pixels
    BH->>BH: 9x9 Fourier components
    BH-->>S: blurHash string (~0.15s)

    S->>BH: decodeBlurHash(hash, w, h)
    BH->>BH: Scale down 20x for compute
    BH->>BH: Reconstruct pixels
    BH->>IMG: Apply blur filter
    BH->>IMG: Scale back up
    BH-->>S: Preview image (~1.25s)`
        }
    ]
};
