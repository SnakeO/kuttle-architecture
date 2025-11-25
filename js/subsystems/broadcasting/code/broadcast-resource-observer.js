// ============================================================
// BroadcastResourceObserver - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'BroadcastResourceObserver',
    filePath: 'app/Observers/Resource/BroadcastResourceObserver.php',
    dependencies: ['ResourceDispatchService', 'BroadcastableModelInterface'],
    methods: [
        { name: 'created', params: 'BroadcastableModelInterface $model', returns: 'void', description: 'Handle model created event' },
        { name: 'updated', params: 'BroadcastableModelInterface $model', returns: 'void', description: 'Handle model updated event' },
        { name: 'deleted', params: 'BroadcastableModelInterface $model', returns: 'void', description: 'Handle model deleted event' },
        { name: 'getBroadcastEventPrefix', params: '', returns: 'string', description: 'ABSTRACT: Return event prefix' },
        { name: 'getBroadcastResource', params: 'BroadcastableModelInterface $model, Crud $crudEvent', returns: 'array', description: 'ABSTRACT: Transform model to broadcast data' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(...) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<abstract>>
${methods}
    }
    class ProducedProductBroadcastResourceObserver {
        <<concrete>>
        +getBroadcastEventPrefix() string
        +getBroadcastResource() array
    }
    class ResourceDispatchService {
        <<dependency>>
        +onCreated()
        +onUpdated()
        +onDeleted()
    }
    ${data.className} <|-- ProducedProductBroadcastResourceObserver
    ${data.className} --> ResourceDispatchService : calls`;
}

registerView('broadcast-resource-observer-code', {
    level: 4,
    parentId: 'broadcasting',
    title: 'BroadcastResourceObserver Class',
    description: 'Abstract observer pattern for broadcasting CRUD operations on models.',
    keyInsights: [
        'Abstract class: subclasses implement getBroadcastEventPrefix() and getBroadcastResource()',
        'Lifecycle hooks: created(), updated(), deleted()',
        'Dependency injected ResourceDispatchService in constructor',
        'ProducedProductBroadcastResourceObserver sets prefix to "produced_product"',
        'getBroadcastResource() returns serialized Resource with inclusions',
        'Registered via model boot() in BroadcastableModel'
    ],
    generator: generateDiagram,
    data
});
