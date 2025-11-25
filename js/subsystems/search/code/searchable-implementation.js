// ============================================================
// Searchable Implementation - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'ProducedProduct (Searchable)',
    filePath: 'app/Models/Product/Made/ProducedProduct.php',
    dependencies: ['Laravel Scout', 'Algolia', 'ProducedProductSalesService'],
    methods: [
        { name: 'shouldBeSearchable', params: '', returns: 'bool', description: 'Filter: is_for_sale, not sold out, irtd=true' },
        { name: 'toSearchableArray', params: '', returns: 'array', description: 'Build locale-prefixed nickname/description' }
    ]
};

function generateDiagram() {
    return `classDiagram
    class ProducedProduct {
        <<model>>
        +shouldBeSearchable() bool
        +toSearchableArray() array
    }
    class Searchable {
        <<trait>>
        +search(query)
        +searchable()
        +unsearchable()
    }
    class ProducedProductSalesService {
        <<service>>
        +isSoldOut(product) bool
    }
    class AlgoliaEngine {
        <<driver>>
        +update(models)
        +delete(models)
        +search(query)
    }
    ProducedProduct ..|> Searchable : uses
    ProducedProduct --> ProducedProductSalesService : checks inventory
    Searchable --> AlgoliaEngine : driver`;
}

registerView('searchable-implementation-code', {
    level: 4,
    parentId: 'search',
    title: 'Searchable Implementation',
    description: 'ProducedProduct Scout integration with filtering and multi-locale indexing.',
    keyInsights: [
        'shouldBeSearchable() checks 3 conditions: is_for_sale, not sold out, irtd',
        'Uses ProducedProductSalesService to check sold out status',
        'toSearchableArray() builds locale-prefixed attributes',
        'Dynamic suffix from producible.config.nickname_suffix',
        'Translations loaded via withAllTranslations()',
        'Example output: {en_nickname: "Mug Name Suffix", en_description: "...", ja_nickname: "..."}'
    ],
    generator: generateDiagram,
    data
});
