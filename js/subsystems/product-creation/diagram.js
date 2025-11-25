// ============================================================
// Product Creation Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'create-product': {
        label: 'Create Product from Description',
        nodes: ['makeCtrl', 'makeProdSvc', 'finishProdJob', 'genDescJob', 'producedProd', 'assetGenSvc', 'openai', 's3'],
        edges: [
            'makeCtrl->makeProdSvc',
            'makeProdSvc->assetGenSvc',
            'makeProdSvc->finishProdJob',
            'makeProdSvc->genDescJob',
            'makeProdSvc->producedProd',
            'assetGenSvc->openai',
            'assetGenSvc->s3'
        ]
    },
    'build-variant': {
        label: 'Build Variant (Async)',
        nodes: ['makeBuildSvc', 'assetGenSvc', 'finishBuildJob', 'builtVariant', 'builtBase', 'mockup', 'printful', 's3'],
        edges: [
            'makeBuildSvc->assetGenSvc',
            'makeBuildSvc->finishBuildJob',
            'makeBuildSvc->builtVariant',
            'makeBuildSvc->builtBase',
            'makeBuildSvc->mockup',
            'assetGenSvc->printful',
            'assetGenSvc->s3'
        ]
    },
    'generate-description': {
        label: 'Generate Nickname & Description',
        nodes: ['genDescJob', 'assetGenSvc', 'openai', 'producedProd'],
        edges: [
            'genDescJob->assetGenSvc',
            'assetGenSvc->openai'
        ]
    },
    'product-release': {
        label: 'Product Release',
        nodes: ['prodCtrl', 'prodProdSvc', 'producedProd'],
        edges: [
            'prodCtrl->prodProdSvc'
        ]
    }
};

// Define ALL edges in the diagram (in order they appear) for hover highlighting
// This must match the order of edges in generateDiagram()
export const allEdges = [
    { from: 'makeCtrl', to: 'makeProdSvc' },
    { from: 'prodCtrl', to: 'prodProdSvc' },
    { from: 'makeProdSvc', to: 'makeBuildSvc' },
    { from: 'makeProdSvc', to: 'assetGenSvc' },
    { from: 'makeProdSvc', to: 'finishProdJob' },
    { from: 'makeProdSvc', to: 'genDescJob' },
    { from: 'makeBuildSvc', to: 'assetGenSvc' },
    { from: 'makeBuildSvc', to: 'finishBuildJob' },
    { from: 'makeProdSvc', to: 'producedProd' },
    { from: 'makeBuildSvc', to: 'builtVariant' },
    { from: 'makeBuildSvc', to: 'builtBase' },
    { from: 'makeBuildSvc', to: 'mockup' },
    { from: 'assetGenSvc', to: 'openai' },
    { from: 'assetGenSvc', to: 'printful' },
    { from: 'assetGenSvc', to: 's3' }
];

export function generateDiagram() {
    return `graph TB
    subgraph "Controllers"
        makeCtrl["<b>MakePrintfulProductController</b><br/><small>Product Creation</small>"]
        prodCtrl["<b>ProducedProductController</b><br/><small>Query/Manage</small>"]
        userCtrl["<b>UserProducedProductController</b><br/><small>User History</small>"]
    end

    subgraph "Services"
        makeProdSvc["<b>MakeProducibleProductService</b><br/><small>Orchestration</small>"]
        makeBuildSvc["<b>MakeBuildableVariantService</b><br/><small>Variant Building</small>"]
        assetGenSvc["<b>BaseAssetGenService</b><br/><small>Image Generation</small>"]
        prodProdSvc["<b>ProducedProductService</b><br/><small>Upscale/Delete</small>"]
    end

    subgraph "Jobs (Async)"
        finishProdJob["<b>FinishProducingProductJob</b><br/><small>OpenAiDalle Queue</small>"]
        finishBuildJob["<b>FinishBuildingVariantJob</b><br/><small>BuildVariant Queue</small>"]
        genDescJob["<b>GenerateDescriptionJob</b><br/><small>OpenAiChat Queue</small>"]
    end

    subgraph "Models"
        producedProd[("ProducedProduct<br/><small>Eloquent</small>")]
        builtVariant[("BuiltVariant<br/><small>Eloquent</small>")]
        builtBase[("BuiltVariantBase<br/><small>Eloquent</small>")]
        mockup[("GeneratedMockup<br/><small>Eloquent</small>")]
    end

    subgraph "External APIs"
        openai["<b>OpenAI DALL-E</b>"]
        printful["<b>Printful</b>"]
        s3["<b>AWS S3</b>"]
    end

    makeCtrl -->|"delegates"| makeProdSvc
    prodCtrl -->|"delegates"| prodProdSvc

    makeProdSvc -->|"creates variants"| makeBuildSvc
    makeProdSvc -->|"generates images"| assetGenSvc
    makeProdSvc -->|"dispatches"| finishProdJob
    makeProdSvc -->|"dispatches"| genDescJob

    makeBuildSvc -->|"generates mockups"| assetGenSvc
    makeBuildSvc -->|"dispatches"| finishBuildJob

    makeProdSvc -->|"creates"| producedProd
    makeBuildSvc -->|"creates"| builtVariant
    makeBuildSvc -->|"creates"| builtBase
    makeBuildSvc -->|"creates"| mockup

    assetGenSvc -->|"image gen"| openai
    assetGenSvc -->|"mockups"| printful
    assetGenSvc -->|"storage"| s3

    classDef controller fill:#e3b341,stroke:#b8860b,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef queue fill:#a371f7,stroke:#8957e5,color:#fff

    class makeCtrl,prodCtrl,userCtrl controller
    class makeProdSvc,makeBuildSvc,assetGenSvc,prodProdSvc service
    class producedProd,builtVariant,builtBase,mockup model
    class openai,printful,s3 external
    class finishProdJob,finishBuildJob,genDescJob queue`;
}
