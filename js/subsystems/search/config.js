// ============================================================
// Search & Discovery Subsystem - Configuration
// ============================================================

export const config = {
    title: 'Search & Discovery',
    description: 'Laravel Scout with Algolia for full-text product search.',
    keyInsights: [
        'Laravel Scout with Algolia driver',
        'Only ProducedProduct model implements Searchable',
        'shouldBeSearchable() filters: is_for_sale, not sold out, irtd=true',
        'Multi-locale indexing: {locale}_nickname, {locale}_description',
        'Dynamic suffix appending from producible config per locale',
        'Dedicated scout queue for async indexing',
        '500-item batch chunks for bulk operations',
        'Indexable repository trait integrates search with pagination',
        'User identification enabled for analytics'
    ],
    sequences: [
        {
            title: 'Index Product on Create/Update',
            description: 'Async indexing via Scout queue',
            diagram: `sequenceDiagram
    participant M as ProducedProduct
    participant S as Scout
    participant Q as Scout Queue
    participant A as Algolia

    M->>S: Model saved event
    S->>M: shouldBeSearchable()
    alt Should index
        M-->>S: true
        S->>M: toSearchableArray()
        M-->>S: {locale}_nickname, {locale}_description
        S->>Q: Queue indexing job
        Q->>A: PUT /indexes/{index}/documents
        A-->>Q: Indexed
    else Skip indexing
        M-->>S: false
        S->>S: Remove from index if exists
    end`
        },
        {
            title: 'Search Products Flow',
            description: 'Repository search with pagination',
            diagram: `sequenceDiagram
    participant C as Controller
    participant R as Repository
    participant S as Scout
    participant A as Algolia
    participant DB as Database

    C->>R: index(builder, search)
    R->>S: Model::search($search)
    S->>A: POST /indexes/{index}/query
    A-->>S: Result IDs
    S-->>R: Collection of IDs
    R->>DB: whereIn('id', $searchIds)
    DB-->>R: Filtered models
    R-->>C: Paginated results`
        }
    ]
};
