// ============================================================
// User Management Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/auth-service.js');
    await import('./code/guest-service.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('user-management', 'User Management', 'web-api-components', true);

// Register the User Management component view
registerView('user-management', {
    level: 3,
    parentId: 'web-api-components',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    erDiagram: config.erDiagram,
    erTitle: config.erTitle,
    sequences: config.sequences,
    flows: flows,
    generator: generateDiagram,
    data
});

// Conditionally register clickable nodes for code drill-down
if (appConfig.showCodeLevel) {
    registerClickableNodes('user-management', {
        'authSvc': 'auth-service-code',
        'guestSvc': 'guest-service-code'
    });
}
