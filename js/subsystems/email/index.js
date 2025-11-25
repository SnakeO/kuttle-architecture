// ============================================================
// Email & Notifications Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/mail-sender-service.js');
    await import('./code/mail-content-service.js');
    await import('./code/newsletter-service.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('email', 'Email & Notifications', 'web-api-components', true);

// Register the Email component view
registerView('email', {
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
    registerClickableNodes('email', {
        'senderSvc': 'mail-sender-service-code',
        'contentSvc': 'mail-content-service-code',
        'newsletterSvc': 'newsletter-service-code'
    });
}
