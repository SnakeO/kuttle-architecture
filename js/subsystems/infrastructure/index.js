// ============================================================
// Infrastructure - Registration
// Laravel Vapor AWS Resources
// ============================================================

import { registerView, registerSubsystem } from '../../core/registry.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';

// Register as top-level subsystem (parentViewId: 'root')
registerSubsystem('infrastructure', 'Infrastructure', 'root', true);

// Register the Infrastructure view
registerView('infrastructure', {
    level: 2,
    parentId: 'root',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    flows: flows,
    generator: generateDiagram
});
