// ============================================================
// Product Creation Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Product Creation',
    description: 'BUILD → PRODUCE → RELEASE pipeline for AI-generated products.',
    keyInsights: [
        'Three-stage pipeline: BUILD (variant config) → PRODUCE (image gen) → RELEASE',
        'Throttling: max 3 simultaneous, 12 unreleased, 24/day per user',
        'DALL-E generates product images from description or tags',
        'Product-specific AssetGenServices (Mug, Leggings, BoxerBriefs, etc.)',
        'Async processing via dedicated queues (OpenAiDalle, BuildVariant, OpenAiChat)',
        'BuiltVariantBase shared across sibling variants for efficiency',
        'Mockups generated via Printful API with concurrent downloads',
        'Result tracking: timestamped operation history in JSON columns',
        'Skin/theme system for prompt customization',
        'SuperAdmins bypass all throttling limits'
    ],
    erDiagram: `erDiagram
    ProducedProduct ||--o{ BuiltVariantBase : has
    BuiltVariantBase ||--o{ BuiltVariant : has
    BuiltVariantBase ||--o{ GeneratedMockup : has
    ProducedProduct }o--|| User : created_by
    ProducedProduct }o--|| PrintfulProduct : producible
    BuiltVariant }o--|| PrintfulVariant : buildable
    ProducedProduct }o--o| Skin : uses

    ProducedProduct {
        id int PK
        user_id int FK
        producible_type string
        producible_id int FK
        prompt_options json
        build_options json
        images json
        ready bool
        irtd bool
        is_for_sale bool
        is_manually_released bool
        upscale_result int
    }
    BuiltVariantBase {
        id int PK
        produced_product_id int FK
        images json
        build_options json
        ready bool
    }
    BuiltVariant {
        id int PK
        built_variant_base_id int FK
        buildable_type string
        buildable_id int FK
    }
    GeneratedMockup {
        id int PK
        built_variant_base_id int FK
        selector string
        images json
        ready bool
    }`,
    erTitle: 'Product Creation Data Model',
    sequences: [
        {
            title: 'Create Product from Description',
            description: 'User creates product by providing a text description',
            diagram: `sequenceDiagram
    participant U as User
    participant C as MakePrintfulProductController
    participant S as MakeProducibleProductService
    participant J as FinishProducingProductJob
    participant AI as OpenAI DALL-E
    participant S3 as AWS S3

    U->>C: POST /make-printful-product
    C->>S: checkIfUserCanCreateNumProducts()
    S->>S: Validate throttle limits
    C->>S: prepareToCreateProductAndVariantsFromMethod()
    S->>S: Create ProducedProduct (ready=false)
    S->>J: Dispatch async job
    J->>AI: Generate image from description
    AI-->>J: Image data
    J->>S3: Save image
    J->>S: createVariantsForProducingProduct()
    S-->>C: ProducedProduct
    C-->>U: ProducedProductResource`
        },
        {
            title: 'Build Variant Flow (Async)',
            description: 'Async job builds variant image and generates mockups',
            diagram: `sequenceDiagram
    participant J as FinishBuildingVariantJob
    participant S as MakeBuildableVariantService
    participant AG as AssetGenService
    participant PF as Printful API
    participant S3 as AWS S3
    participant WS as WebSocket

    J->>S: finishCreatingBuiltVariant()
    S->>AG: generateSavedImageForBuiltVariant()
    AG->>S3: Save variant image
    S->>S: finishCreatingVariantGroup()
    Note over S: Create sibling variants
    S->>S: createGeneratedMockupForBuiltVariant()
    S->>AG: generateMockupAssetGroupForBuiltVariant()
    AG->>PF: Request mockups
    PF-->>AG: Mockup URLs
    AG->>S3: Download and save mockups
    S-->>WS: Broadcast product update`
        },
        {
            title: 'Generate Nicknames and Description',
            description: 'Async job generates product metadata from image description',
            diagram: `sequenceDiagram
    participant J as GenerateDescriptionJob
    participant AG as AssetGenService
    participant AI as OpenAI Chat
    participant DB as Database

    J->>AG: generateProducedProductNicknameAndDescription()
    AG->>AI: Generate from dalle_description
    AI-->>AG: nicknames[], description
    AG-->>J: Metadata
    J->>J: Select random nickname
    J->>DB: Create ProducedProductTranslation
    J->>DB: Touch product (updated_at)`
        },
        {
            title: 'Product Release Flow',
            description: 'Product becomes available for sale after release period',
            diagram: `sequenceDiagram
    participant U as User
    participant C as ProducedProductController
    participant P as ProducedProduct
    participant CA as ResponseCache

    Note over P: release_days elapsed OR manual release
    U->>C: PATCH /produced-products/{id}/mark-for-sale
    C->>P: Check isReleased()
    alt Released
        C->>P: Set is_for_sale=true
        C->>CA: Clear response cache
        C-->>U: Success
    else Not Released
        C-->>U: 403 Forbidden
    end`
        }
    ]
};
