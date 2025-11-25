// ============================================================
// Search & Discovery Subsystem - Diagram Generator
// ============================================================

// Define flows with their active nodes and edges for interactive highlighting
export const flows = {
    'all': {
        label: 'All Components',
        nodes: ['*'],
        edges: ['*']
    },
    'search-query': {
        label: 'Search Query',
        nodes: ['repo', 'product', 'scout'],
        edges: ['repo->product', 'product->scout']
    },
    'indexing': {
        label: 'Search Indexing',
        nodes: ['product', 'scout', 'scoutQueue', 'algolia'],
        edges: ['product->scout', 'scout->scoutQueue', 'scoutQueue->algolia']
    },
    'data-transform': {
        label: 'Data Transformation',
        nodes: ['product', 'algolia'],
        edges: ['product->algolia']
    }
};

export function generateDiagram() {
    return `graph TB
    subgraph "Repository Layer"
        repo["<b>ProducedProductRepository</b><br/><small>Indexable Trait</small>"]
    end

    subgraph "Model Layer"
        product["<b>ProducedProduct</b><br/><small>Searchable Trait</small>"]
    end

    subgraph "Scout Framework"
        scout["<b>Laravel Scout</b><br/><small>Search Abstraction</small>"]
        scoutQueue["<b>Scout Queue</b><br/><small>Async Indexing</small>"]
    end

    subgraph "External"
        algolia["<b>Algolia</b><br/><small>Search Engine</small>"]
    end

    repo -->|"search()"| product
    product -->|"Searchable trait"| scout
    scout -->|"queue updates"| scoutQueue
    scoutQueue -->|"sync"| algolia
    product -->|"toSearchableArray()"| algolia
    product -->|"shouldBeSearchable()"| scout

    classDef model fill:#79c0ff,stroke:#58a6ff,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff
    classDef external fill:#8b949e,stroke:#6e7681,color:#fff
    classDef queue fill:#a371f7,stroke:#8957e5,color:#fff

    class product model
    class repo,scout service
    class algolia external
    class scoutQueue queue`;
}
