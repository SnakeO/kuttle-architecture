// ============================================================
// Frontend UI Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';

// Register subsystem for nav tree and C3 overview diagram
// Note: Using 'containers' as parent since frontend is at the container level
registerSubsystem('frontend-ui', 'Frontend UI', 'containers', true);

// Register the component view
registerView('frontend-ui', {
    level: 3,
    parentId: 'containers',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    sequences: config.sequences,
    flows: flows,
    generator: generateDiagram,
    data
});

// Register clickable nodes for drill-down (if we add code views later)
// registerClickableNodes('frontend-ui', {
//     'useCart': 'use-cart-code',
//     'useBuilder': 'use-builder-code',
//     'apiSvc': 'api-service-code'
// });
