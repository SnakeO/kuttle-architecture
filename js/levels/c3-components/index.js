// ============================================================
// C3 Components Overview - Registration
// Must be imported AFTER all subsystems have registered
// ============================================================

import { registerView, registerClickableNodes, getSubsystems } from '../../core/registry.js';
import { generateDiagram } from './diagram.js';
import { config } from './config.js';

// Register the Web API Components overview view
registerView('web-api-components', {
    level: 3,
    parentId: 'containers',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    generator: generateDiagram
});

// Build clickable nodes from registered subsystems
// Only implemented subsystems are clickable
function buildClickableNodes() {
    const subsystems = getSubsystems();
    const nodeMap = {};

    subsystems.forEach(sub => {
        if (sub.implemented) {
            nodeMap[sub.id] = sub.id;
        }
    });

    // Also add the shopping alias since diagram uses 'shopping' as node id
    if (nodeMap['shopping-checkout']) {
        nodeMap['shopping'] = 'shopping-checkout';
    }

    return nodeMap;
}

registerClickableNodes('web-api-components', buildClickableNodes());
