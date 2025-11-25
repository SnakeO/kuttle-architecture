# MugmeBro API - C4 Architecture Documentation

Interactive C4 Model documentation for the MugmeBro API Laravel backend.

## Quick Start

```bash
# Serve locally (ES modules require HTTP server)
npx serve .
# or
python3 -m http.server 8000
```

Open http://localhost:8000 (or :3000 for serve)

## Architecture Overview

This is a modular, registry-based system using the C4 Model with 4 levels:
- **C1 System Context** - High-level view of external dependencies
- **C2 Containers** - Major system components (Web API, Database, etc.)
- **C3 Components** - Overview of all subsystems (auto-generated from registry)
- **C4 Code** - Class-level detail for individual services

## Configuration

Edit `js/config.js` to control application behavior:

```javascript
export const appConfig = {
    showCodeLevel: true,  // Toggle C4 Code level views (class diagrams)
};
```

| Option | Default | Description |
|--------|---------|-------------|
| `showCodeLevel` | `true` | Show/hide C4 Code level views. When `false`, service nodes in diagrams won't be clickable and code-level items won't appear in the nav tree. |

## File Structure

```
docs/mugmebro-api/
├── index.html              # Single HTML shell
├── css/styles.css          # Dark theme styling
├── CLAUDE.md
└── js/
    ├── main.js             # Entry point - controls import order
    ├── config.js           # Global configuration (showCodeLevel, etc.)
    ├── core/
    │   ├── registry.js     # Central registry (views, hierarchy, clickableNodes, subsystems)
    │   ├── state.js        # Global state management
    │   └── app.js          # Rendering engine
    ├── levels/
    │   ├── c1-context/     # System Context level
    │   ├── c2-containers/  # Container level
    │   └── c3-components/  # Auto-generated overview (reads from registry.subsystems)
    └── subsystems/
        └── shopping-checkout/   # Example subsystem
            ├── index.js         # Registration + imports code views
            ├── data.js          # Nodes, relationships, nodeDetails
            ├── diagram.js       # Mermaid diagram generator
            ├── config.js        # Title, description, keyInsights, erDiagram, sequences
            └── code/            # C4 Code level views
                ├── cart-service.js
                ├── stripe-service.js
                └── coupon-service.js
```

## Adding a New Subsystem

### Step 1: Create the subsystem folder

```bash
mkdir -p js/subsystems/your-subsystem/code
```

### Step 2: Create the 4 required files

**index.js** - Registration entry point:
```javascript
import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/main-service.js');
}

// Register subsystem for nav tree and C3 overview diagram
registerSubsystem('your-subsystem', 'Display Name', 'web-api-components', true);

// Register the component view
registerView('your-subsystem', {
    level: 3,
    parentId: 'web-api-components',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    erDiagram: config.erDiagram,        // optional
    erTitle: config.erTitle,            // optional
    sequences: config.sequences,        // optional
    generator: generateDiagram,
    data
});

// Conditionally register clickable nodes for code drill-down
if (appConfig.showCodeLevel) {
    registerClickableNodes('your-subsystem', {
        'mainSvc': 'main-service-code'
    });
}
```

**data.js** - Component data:
```javascript
export const data = {
    nodes: [
        { id: 'main-controller', name: 'MainController', type: 'controller', description: '...', technology: 'Laravel Controller', filePath: 'app/Http/Controllers/...' },
        { id: 'main-service', name: 'MainService', type: 'service', description: '...', technology: 'Laravel Service', filePath: 'app/Services/...' },
        // types: controller, service, model, external, queue, database
    ],
    relationships: [
        { from: 'main-controller', to: 'main-service', label: 'Uses' }
    ],
    nodeDetails: {
        'main-service': {
            title: 'MainService',
            type: 'Service',
            description: 'Detailed description...',
            technology: 'Laravel Service',
            filePath: 'app/Services/...',
            dependencies: ['OtherService']
        }
    }
};
```

**diagram.js** - Mermaid diagram:
```javascript
export function generateDiagram() {
    return `graph TB
    subgraph "Controllers"
        mainCtrl["<b>MainController</b><br/><small>Description</small>"]
    end

    subgraph "Services"
        mainSvc["<b>MainService</b><br/><small>Description</small>"]
    end

    mainCtrl -->|"delegates"| mainSvc

    classDef controller fill:#e3b341,stroke:#b8860b,color:#000
    classDef service fill:#3fb950,stroke:#238636,color:#fff

    class mainCtrl controller
    class mainSvc service`;
}
```

**config.js** - Metadata and optional diagrams:
```javascript
export const config = {
    title: 'Your Subsystem',
    description: 'Brief description of this subsystem.',
    keyInsights: [
        'Key insight 1',
        'Key insight 2'
    ],
    // Optional: Entity Relationship diagram
    erDiagram: `erDiagram
    Entity1 ||--o{ Entity2 : has
    Entity1 {
        id int PK
        name string
    }`,
    erTitle: 'Data Model',
    // Optional: Sequence diagrams
    sequences: [
        {
            title: 'Main Flow',
            description: 'Description of sequence',
            diagram: `sequenceDiagram
    participant U as User
    participant C as Controller
    U->>C: Request
    C-->>U: Response`
        }
    ]
};
```

### Step 3: Add import to main.js

```javascript
// In js/main.js, add your import BEFORE c3-components:
import './subsystems/your-subsystem/index.js';
```

### Step 4: Add C4 Code views (optional)

Create files in `code/` subfolder:

```javascript
// code/main-service.js
import { registerView } from '../../../core/registry.js';

const data = {
    className: 'MainService',
    filePath: 'app/Services/MainService.php',
    dependencies: ['OtherService'],
    methods: [
        { name: 'doSomething', params: 'string $input', returns: 'Result', description: 'Does something' }
    ]
};

function generateDiagram() {
    const methods = data.methods.map(m =>
        `        +${m.name}(${m.params}) ${m.returns}`
    ).join('\n');

    return `classDiagram
    class ${data.className} {
        <<service>>
${methods}
    }`;
}

registerView('main-service-code', {
    level: 4,
    parentId: 'your-subsystem',
    title: 'MainService Class',
    description: 'Description of the service class.',
    keyInsights: [
        'Key insight about implementation'
    ],
    generator: generateDiagram,
    data
});
```

## Planned Subsystems

These are commented out in `js/main.js` and ready to implement:

- `user-management` - Auth, registration, profiles
- `product-creation` - Product builder, variants, mockups
- `orders-fulfillment` - Order processing, Printful fulfillment
- `image-processing` - Image uploads, transformations
- `search` - Product/creator search
- `email` - Transactional emails
- `broadcasting` - WebSocket/real-time updates
- `jobs` - Background job processing

## Registry API

```javascript
import { registerView, registerClickableNodes, registerSubsystem, getView, getSubsystems } from './core/registry.js';

// Register a view
registerView('view-id', { level, parentId, title, description, generator, ... });

// Register clickable diagram nodes
registerClickableNodes('view-id', { 'nodeId': 'target-view-id' });

// Register subsystem (appears in nav + C3 overview)
registerSubsystem('id', 'Display Name', 'parent-view-id', implemented);

// Get registered subsystems
const subsystems = getSubsystems();
```

## Diagram Node Types

Use these CSS classes in Mermaid diagrams for consistent styling:

| Type | Class | Color |
|------|-------|-------|
| Controller | `controller` | Yellow (#e3b341) |
| Service | `service` | Green (#3fb950) |
| Model | `model` | Blue (#79c0ff) |
| External | `external` | Gray (#8b949e) |
| Queue | `queue` | Purple (#a371f7) |
| Database | `database` | Blue (#79c0ff) |

## Clickable Nodes

To make diagram nodes drillable:

1. Use consistent node IDs in `diagram.js` (e.g., `cartSvc`)
2. Register mapping in `index.js`: `registerClickableNodes('view-id', { 'cartSvc': 'cart-service-code' })`
3. Ensure target view is registered via `registerView()`

The app automatically adds click handlers to matching SVG elements.

## Key Files Reference

| File | Purpose |
|------|---------|
| `js/config.js` | Global configuration (showCodeLevel toggle) |
| `js/main.js` | Import order controls registration sequence |
| `js/core/registry.js` | Central store for all views and navigation |
| `js/core/app.js` | Rendering engine, nav tree builder |
| `js/levels/c3-components/diagram.js` | Auto-generates overview from `getSubsystems()` |
