// ============================================================
// useBuilder Store - C4 Code Level View
// ============================================================

import { registerView } from '../../../../core/registry.js';

const data = {
    className: 'useBuilder',
    filePath: 'src/store/useBuilder.js',
    dependencies: ['buildApi', 'Laravel Echo (Pusher)'],
    state: [
        { name: 'builderState', type: 'string', description: 'pre-build | building | finished' },
        { name: 'canStartBuild', type: 'boolean', description: 'Form validation state' },
        { name: 'selectedTags', type: 'string[]', description: 'Selected style tags' },
        { name: 'numBuilding', type: 'number', description: 'Count of products being generated' },
        { name: 'listeningToProducts', type: 'Object[]', description: 'Products with active WebSocket listeners' }
    ],
    getters: [
        { name: 'isBuilding', returns: 'boolean', description: 'True if currently generating' },
        { name: 'buildBtnTxt', returns: 'string', description: 'Dynamic button text' },
        { name: 'useBuilderBus', returns: 'EventBus', description: 'Event bus for builder events' }
    ],
    actions: [
        { name: 'startBuild', params: '', returns: 'Promise<void>', description: 'Initiate product generation via buildApi' },
        { name: 'listenToBuildingProduct', params: 'product', returns: 'Promise<void>', description: 'Subscribe to WebSocket channel for product updates' },
        { name: 'stopListeningToBuildingProduct', params: 'product', returns: 'Promise<void>', description: 'Unsubscribe from WebSocket channel' },
        { name: 'completeBuild', params: '', returns: 'void', description: 'Mark build as finished, reset after 2 min' }
    ]
};

function generateDiagram() {
    const stateLines = data.state.map(s =>
        `        -${s.name}: ${s.type}`
    ).join('\n');

    const getterLines = data.getters.map(g =>
        `        +${g.name}() ${g.returns}`
    ).join('\n');

    const actionLines = data.actions.map(a =>
        `        +${a.name}(${a.params}) ${a.returns}`
    ).join('\n');

    return `classDiagram
    class useBuilder {
        <<Pinia Store>>
${stateLines}
${getterLines}
${actionLines}
    }

    class buildApi {
        <<dependency>>
    }
    class LaravelEcho {
        <<dependency>>
        +channel(name) Channel
        +leave(channel) void
    }

    useBuilder --> buildApi : POST /build
    useBuilder --> LaravelEcho : WebSocket events`;
}

registerView('store-useBuilder-code', {
    level: 4,
    parentId: 'page-builder',
    title: 'useBuilder Store',
    description: 'Pinia store managing AI product generation with real-time WebSocket updates.',
    keyInsights: [
        'State machine: pre-build → building → finished',
        'startBuild() calls buildApi with selected tags',
        'listenToBuildingProduct() subscribes to Pusher channel',
        'WebSocket events: progress, completed, error',
        'Event bus emits: started-producing-products, producing-product-completed',
        'Auto-resets to pre-build after 2 minutes'
    ],
    generator: generateDiagram,
    data
});
