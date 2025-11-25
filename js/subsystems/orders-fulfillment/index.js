// ============================================================
// Orders & Fulfillment Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/order-service.js');
    await import('./code/printful-order-service.js');
    await import('./code/printful-client-service.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('orders-fulfillment', 'Orders & Fulfillment', 'web-api-components', true);

// Register the Orders & Fulfillment component view
registerView('orders-fulfillment', {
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
    registerClickableNodes('orders-fulfillment', {
        'orderSvc': 'order-service-code',
        'printfulSvc': 'printful-order-service-code',
        'printfulClient': 'printful-client-service-code'
    });
}
