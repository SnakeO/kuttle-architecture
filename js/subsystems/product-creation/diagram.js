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

export function generateDiagram() {
    return `graph LR
    subgraph produce["1. PRODUCE"]
        direction TB
        makeCtrl["<b>MakePrintfulProductController</b><br/><small>Product Creation</small>"]
        makeProdSvc["<b>MakeProducibleProductService</b><br/><small>Orchestration</small>"]
        finishProdJob["<b>FinishProducingProductJob</b><br/><small>OpenAiDalle Queue</small>"]
        genDescJob["<b>GenerateDescriptionJob</b><br/><small>OpenAiChat Queue</small>"]
        producedProd[("ProducedProduct")]

        makeCtrl -->|"delegates"| makeProdSvc
        makeProdSvc -->|"dispatches"| finishProdJob
        makeProdSvc -->|"dispatches"| genDescJob
        makeProdSvc -->|"creates"| producedProd
    end

    subgraph build["2. BUILD"]
        direction TB
        makeBuildSvc["<b>MakeBuildableVariantService</b><br/><small>Variant Building</small>"]
        finishBuildJob["<b>FinishBuildingVariantJob</b><br/><small>BuildVariant Queue</small>"]
        builtVariant[("BuiltVariant")]
        builtBase[("BuiltVariantBase")]
        mockup[("GeneratedMockup")]

        makeBuildSvc -->|"dispatches"| finishBuildJob
        makeBuildSvc -->|"creates"| builtVariant
        makeBuildSvc -->|"creates"| builtBase
        makeBuildSvc -->|"creates"| mockup
    end

    subgraph release["3. RELEASE"]
        direction TB
        prodCtrl["<b>ProducedProductController</b><br/><small>Query/Manage</small>"]
        userCtrl["<b>UserProducedProductController</b><br/><small>User History</small>"]
        prodProdSvc["<b>ProducedProductService</b><br/><small>Upscale/Delete</small>"]

        prodCtrl -->|"delegates"| prodProdSvc
    end

    subgraph shared["Shared Services"]
        direction TB
        assetGenSvc["<b>BaseAssetGenService</b><br/><small>Image Generation</small>"]

        subgraph external["External APIs"]
            openai["<b>OpenAI DALL-E</b>"]
            printful["<b>Printful</b>"]
            s3["<b>AWS S3</b>"]
        end

        assetGenSvc -->|"image gen"| openai
        assetGenSvc -->|"mockups"| printful
        assetGenSvc -->|"storage"| s3
    end

    %% Pipeline flow
    makeProdSvc -->|"creates variants"| makeBuildSvc
    producedProd -.->|"released"| prodCtrl

    %% Shared service connections
    makeProdSvc -->|"generates images"| assetGenSvc
    makeBuildSvc -->|"generates mockups"| assetGenSvc

    classDef controller fill:#e3b341,stroke:#b8860b,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef queue fill:#f0883e,stroke:#d47616,color:#fff

    class makeCtrl,prodCtrl,userCtrl controller
    class makeProdSvc,makeBuildSvc,assetGenSvc,prodProdSvc service
    class producedProd,builtVariant,builtBase,mockup model
    class openai,printful,s3 external
    class finishProdJob,finishBuildJob,genDescJob queue`;
}
