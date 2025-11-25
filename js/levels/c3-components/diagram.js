// ============================================================
// C3 Components Overview - Diagram Generator
// Auto-builds from registered subsystems
// ============================================================

import { getSubsystems } from '../../core/registry.js';

export function generateDiagram() {
    const subsystems = getSubsystems();

    // Separate implemented from placeholder
    const implemented = subsystems.filter(s => s.implemented);
    const placeholder = subsystems.filter(s => !s.implemented);

    // Build node definitions
    const implementedNodes = implemented.map(s =>
        `${s.id}["<b>${s.name}</b><br/><small>IMPLEMENTED</small>"]`
    ).join('\n        ');

    const placeholderNodes = placeholder.map(s =>
        `${s.id}["<b>${s.name}</b><br/><small>placeholder</small>"]`
    ).join('\n        ');

    // Add static placeholder subsystems that aren't registered yet
    const staticPlaceholders = [
        { id: 'users', name: 'User Management' },
        { id: 'products', name: 'Product Creation' },
        { id: 'orders', name: 'Orders & Fulfillment' },
        { id: 'images', name: 'Image Processing' },
        { id: 'search', name: 'Search & Discovery' },
        { id: 'broadcast', name: 'Broadcasting' },
        { id: 'jobs', name: 'Async Jobs' },
        { id: 'email', name: 'Email' }
    ].filter(s => !subsystems.some(sub => sub.id === s.id));

    const staticNodes = staticPlaceholders.map(s =>
        `${s.id}["<b>${s.name}</b><br/><small>placeholder</small>"]`
    ).join('\n        ');

    return `graph TB
    subgraph "Web API Subsystems"
        ${implementedNodes}
        ${placeholderNodes}
        ${staticNodes}
    end

    shopping -->|"creates"| orders
    products -->|"generates"| images
    products -->|"lists in"| shopping
    orders -->|"notifies via"| email

    classDef implemented fill:#3fb950,stroke:#238636,color:#fff
    classDef placeholder fill:#30363d,stroke:#6e7681,color:#8b949e

    class ${implemented.map(s => s.id).join(',')} implemented
    class ${[...placeholder.map(s => s.id), ...staticPlaceholders.map(s => s.id)].join(',')} placeholder`;
}
