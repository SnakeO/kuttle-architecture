// ============================================================
// Broadcasting Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/resource-dispatch-service.js');
    await import('./code/broadcast-resource-observer.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('broadcasting', 'Broadcasting', 'web-api-components', true);

// Register the Broadcasting component view
registerView('broadcasting', {
    level: 3,
    parentId: 'web-api-components',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    sequences: config.sequences,
    flows: flows,
    generator: generateDiagram,
    data
});

// Conditionally register clickable nodes for code drill-down
if (appConfig.showCodeLevel) {
    registerClickableNodes('broadcasting', {
        'dispatchSvc': 'resource-dispatch-service-code',
        'baseObs': 'broadcast-resource-observer-code'
    });
}
