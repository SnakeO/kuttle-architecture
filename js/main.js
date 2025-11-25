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

// Frontend
import './subsystems/frontend-ui/index.js';

// Backend subsystems
import './subsystems/shopping-checkout/index.js';
import './subsystems/user-management/index.js';
import './subsystems/product-creation/index.js';
import './subsystems/orders-fulfillment/index.js';
import './subsystems/image-processing/index.js';
import './subsystems/search/index.js';
import './subsystems/broadcasting/index.js';
import './subsystems/async-jobs/index.js';
import './subsystems/email/index.js';

// Import C3 overview LAST (it builds clickable nodes from registry.subsystems)
import './levels/c3-components/index.js';

// Initialize application
initApp();
