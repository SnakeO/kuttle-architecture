// ============================================================
// Central Registry - Stores all views, hierarchy, and clickable nodes
// ============================================================

export const registry = {
    views: {},              // viewId -> viewConfig
    hierarchy: {},          // viewId -> parentId
    clickableNodes: {},     // viewId -> { nodeId: targetViewId }
    subsystems: [],         // list of registered subsystem info
};

/**
 * Register a view with the registry
 * @param {string} viewId - Unique identifier for the view
 * @param {object} config - View configuration (level, title, description, generator, etc.)
 */
export function registerView(viewId, config) {
    registry.views[viewId] = config;
    if (config.parentId) {
        registry.hierarchy[viewId] = config.parentId;
    }
}

/**
 * Register clickable nodes for a view
 * @param {string} viewId - View these nodes belong to
 * @param {object} nodeMap - Map of nodeId -> targetViewId
 */
export function registerClickableNodes(viewId, nodeMap) {
    registry.clickableNodes[viewId] = nodeMap;
}

/**
 * Register a subsystem (for nav tree and C3 overview)
 * @param {string} id - Subsystem view ID
 * @param {string} name - Display name
 * @param {string} parentViewId - Parent view (usually 'web-api-components')
 * @param {boolean} implemented - Whether this subsystem is fully documented
 */
export function registerSubsystem(id, name, parentViewId, implemented = true) {
    registry.subsystems.push({ id, name, parentViewId, implemented });
}

/**
 * Get view config by ID
 */
export function getView(viewId) {
    return registry.views[viewId];
}

/**
 * Get parent view ID
 */
export function getParent(viewId) {
    return registry.hierarchy[viewId];
}

/**
 * Get clickable nodes for a view
 */
export function getClickableNodes(viewId) {
    return registry.clickableNodes[viewId] || {};
}

/**
 * Get all registered subsystems
 */
export function getSubsystems() {
    return registry.subsystems;
}

/**
 * Build navigation stack (breadcrumb path) for a view
 */
export function buildNavigationStack(viewId) {
    const stack = [];
    let current = viewId;
    while (current) {
        stack.unshift(current);
        current = registry.hierarchy[current];
    }
    return stack;
}
