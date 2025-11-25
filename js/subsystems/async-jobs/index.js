// ============================================================
// Async Jobs Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/finish-producing-product-job.js');
    await import('./code/sync-printful-order-job.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('async-jobs', 'Async Jobs', 'web-api-components', true);

// Register the Async Jobs component view
registerView('async-jobs', {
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
    registerClickableNodes('async-jobs', {
        'finishProducing': 'finish-producing-product-job-code',
        'syncOrder': 'sync-printful-order-job-code'
    });
}
