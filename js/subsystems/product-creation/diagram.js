// ============================================================
// Product Creation Subsystem - Diagram Generator
// ============================================================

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
