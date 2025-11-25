// ============================================================
// Shopping & Checkout Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram } from './diagram.js';
import { config } from './config.js';

// Import C4 code views
import './code/cart-service.js';
import './code/stripe-service.js';
import './code/coupon-service.js';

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
    generator: generateDiagram,
    data
});

// Register clickable nodes - services drill into code views
registerClickableNodes('shopping-checkout', {
    'cartSvc': 'cart-service-code',
    'stripeSvc': 'stripe-service-code',
    'couponSvc': 'coupon-service-code'
});
