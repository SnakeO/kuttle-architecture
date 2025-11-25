// ============================================================
// MugmeBro API - C4 Architecture Documentation
// Entry Point
// ============================================================

// Import core
import { initApp } from './core/app.js';

// Import top levels first (C1, C2)
import './levels/c1-context/index.js';
import './levels/c2-containers/index.js';

// Import subsystems (add new imports here)
// These register themselves in the registry
import './subsystems/shopping-checkout/index.js';
// import './subsystems/user-management/index.js';      // future
// import './subsystems/product-creation/index.js';     // future
// import './subsystems/orders-fulfillment/index.js';   // future
// import './subsystems/image-processing/index.js';     // future
// import './subsystems/search/index.js';               // future
// import './subsystems/email/index.js';                // future
// import './subsystems/broadcasting/index.js';         // future
// import './subsystems/jobs/index.js';                 // future

// Import C3 overview LAST (it builds clickable nodes from registry.subsystems)
import './levels/c3-components/index.js';

// Initialize application
initApp();
