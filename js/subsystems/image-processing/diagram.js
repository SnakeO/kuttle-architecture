// ============================================================
// Image Processing Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'generate-image': {
        label: 'AI Image Generation',
        nodes: ['imageSvc', 'dalle', 's3', 'imagekit'],
        edges: ['imageSvc->dalle', 'imageSvc->s3', 'imageSvc->imagekit']
    },
    'product-image': {
        label: 'Product Image Creation',
        nodes: ['prodImgSvc', 'imageSvc', 's3'],
        edges: ['prodImgSvc->imageSvc', 'imageSvc->s3']
    },
    'variant-image': {
        label: 'Variant Image Building',
        nodes: ['variantImgSvc', 'imageSvc', 'prodImgSvc'],
        edges: ['variantImgSvc->imageSvc', 'variantImgSvc->prodImgSvc']
    },
    'upscale': {
        label: 'Image Upscaling',
        nodes: ['upscaleJob', 'upscaleSvc', 'clipdrop'],
        edges: ['upscaleJob->upscaleSvc', 'upscaleSvc->clipdrop']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Core Services"
        imageSvc["<b>ImageService</b><br/><small>Orchestration, DALL-E</small>"]
        upscaleSvc["<b>ImageUpscaleService</b><br/><small>ClipDrop Upscaling</small>"]
        blurhashSvc["<b>ImageBlurHashService</b><br/><small>Placeholders</small>"]
    end

    subgraph "Image Manipulation"
        borderSvc["<b>ImageBorderRemovalService</b><br/><small>Portrait Borders</small>"]
        overlaySvc["<b>ImageOverlayService</b><br/><small>Overlay Composition</small>"]
    end

    subgraph "Product Image Services"
        prodImgSvc["<b>ProducedProductImageService</b><br/><small>Product Storage</small>"]
        variantImgSvc["<b>BuiltVariantImageService</b><br/><small>Variant Storage</small>"]
    end

    subgraph "Jobs (Async)"
        upscaleJob["<b>UpscaleProducedProductImageJob</b><br/><small>ClipDrop Queue</small>"]
    end

    subgraph "External Services"
        dalle["<b>OpenAI DALL-E</b>"]
        clipdrop["<b>ClipDrop</b>"]
        s3["<b>AWS S3</b>"]
        imagekit["<b>ImageKit CDN</b>"]
    end

    imageSvc -->|"generates"| dalle
    imageSvc -->|"stores"| s3
    imageSvc -->|"transforms"| imagekit

    upscaleSvc -->|"async upscale"| clipdrop
    upscaleJob -->|"calls"| upscaleSvc

    prodImgSvc -->|"uses"| imageSvc
    variantImgSvc -->|"uses"| imageSvc
    variantImgSvc -->|"uses"| prodImgSvc

    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef queue fill:#a371f7,stroke:#8957e5,color:#fff

    class imageSvc,upscaleSvc,blurhashSvc,borderSvc,overlaySvc,prodImgSvc,variantImgSvc service
    class dalle,clipdrop,s3,imagekit external
    class upscaleJob queue`;
}
