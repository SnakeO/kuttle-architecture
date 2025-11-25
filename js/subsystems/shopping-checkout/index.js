// ============================================================
// Shopping & Checkout Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/cart-service.js');
    await import('./code/stripe-service.js');
    await import('./code/coupon-service.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('shopping-checkout', 'Shopping & Checkout', 'web-api-components', true);

// Register the Shopping & Checkout component view
registerView('shopping-checkout', {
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
    registerClickableNodes('shopping-checkout', {
        'cartSvc': 'cart-service-code',
        'stripeSvc': 'stripe-service-code',
        'couponSvc': 'coupon-service-code'
    });
}
