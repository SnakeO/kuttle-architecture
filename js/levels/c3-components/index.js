// ============================================================
// C3 Components Overview - Registration
// Must be imported AFTER all subsystems have registered
// ============================================================

import { registerView, registerClickableNodes, getSubsystems } from '../../core/registry.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';

// Register the Web API Components overview view
registerView('web-api-components', {
    level: 3,
    parentId: 'containers',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    flows: flows,
    generator: generateDiagram
});

// Map diagram node IDs (camelCase) to view IDs (hyphenated)
// Mermaid doesn't handle hyphens in node IDs, so we use short names
registerClickableNodes('web-api-components', {
    'userMgmt': 'user-management',
    'shopping': 'shopping-checkout',
    'orders': 'orders-fulfillment',
    'productCreate': 'product-creation',
    'imageProc': 'image-processing',
    'searchDisc': 'search',
    'asyncJobs': 'async-jobs',
    'broadcast': 'broadcasting',
    'emailNotif': 'email'
});
