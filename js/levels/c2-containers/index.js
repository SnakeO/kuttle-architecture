// ============================================================
// C2 Containers - Registration
// ============================================================

import { registerView, registerClickableNodes } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram } from './diagram.js';
import { config } from './config.js';

// Register the Containers view
registerView('containers', {
    level: 2,
    parentId: 'system-context',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    generator: generateDiagram,
    data
});

// Register clickable nodes - clicking api drills into web-api-components, frontend drills into frontend-ui
registerClickableNodes('containers', {
    'api': 'web-api-components',
    'frontend': 'frontend-ui'
});
