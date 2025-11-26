// ============================================================
// C1 System Context - Registration
// ============================================================

import { registerView, registerClickableNodes } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram } from './diagram.js';
import { config } from './config.js';

// Register the System Context view
registerView('system-context', {
    level: 1,
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    generator: generateDiagram,
    data
});

// Register clickable nodes - clicking drills into detailed views
registerClickableNodes('system-context', {
    'api': 'containers',
    'frontend': 'frontend-ui'
});
