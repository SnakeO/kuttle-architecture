// ============================================================
// Product Creation Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows, allEdges } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/make-producible-product-service.js');
    await import('./code/make-buildable-variant-service.js');
    await import('./code/base-asset-gen-service.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('product-creation', 'Product Creation', 'web-api-components', true);

// Register the Product Creation component view
registerView('product-creation', {
    level: 3,
    parentId: 'web-api-components',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    erDiagram: config.erDiagram,
    erTitle: config.erTitle,
    sequences: config.sequences,
    flows: flows,
    allEdges: allEdges,
    generator: generateDiagram,
    data
});

// Conditionally register clickable nodes for code drill-down
if (appConfig.showCodeLevel) {
    registerClickableNodes('product-creation', {
        'makeProdSvc': 'make-producible-product-service-code',
        'makeBuildSvc': 'make-buildable-variant-service-code',
        'assetGenSvc': 'base-asset-gen-service-code'
    });
}
