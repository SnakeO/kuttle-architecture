// ============================================================
// Frontend UI Subsystem - Registration
// Page-centric architecture with drill-down support
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Import page drill-down views
await import('./pages/home.js');
await import('./pages/product-listing.js');
await import('./pages/product-detail.js');
await import('./pages/builder.js');
await import('./pages/cart-checkout.js');
await import('./pages/orders.js');
await import('./pages/order-detail.js');
await import('./pages/profile.js');
await import('./pages/admin.js');

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/stores/useCart.js');
    await import('./code/stores/useBuilder.js');
    await import('./code/stores/useUser.js');
    await import('./code/services/apiService.js');
    await import('./code/api/cartApi.js');
    await import('./code/api/buildApi.js');
}

// Register subsystem for nav tree and C3 overview diagram
registerSubsystem('frontend-ui', 'Frontend UI', 'containers', true);

// Register the Frontend UI component view
registerView('frontend-ui', {
    level: 3,
    parentId: 'containers',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    sequences: config.sequences,
    flows: flows,
    generator: generateDiagram,
    data
});

// Register clickable nodes for page drill-down
registerClickableNodes('frontend-ui', {
    'homePage': 'page-home',
    'leggingsListing': 'page-product-listing',
    'boxersListing': 'page-product-listing',
    'productDetail': 'page-product-detail',
    'builderPage': 'page-builder',
    'cartCheckout': 'page-cart-checkout',
    'ordersListing': 'page-orders',
    'orderDetail': 'page-order-detail',
    'profilePage': 'page-profile',
    'adminReleased': 'page-admin',
    'adminUnreleased': 'page-admin'
});
