// ============================================================
// Global State Management
// ============================================================

export const state = {
    currentView: 'system-context',
    navigationStack: [],
    selectedNode: null,
    layoutDirections: {
        'async-jobs': 'LR'  // Default async-jobs to horizontal
    },
    zoomLevel: 1  // 1 = 100%, 0.5 = 50%, 2 = 200%
};

/**
 * Update the current view
 */
export function setCurrentView(viewId) {
    state.currentView = viewId;
}

/**
 * Update the navigation stack
 */
export function setNavigationStack(stack) {
    state.navigationStack = stack;
}

/**
 * Set the selected node (for detail panel)
 */
export function setSelectedNode(nodeId) {
    state.selectedNode = nodeId;
}

/**
 * Clear the selected node
 */
export function clearSelectedNode() {
    state.selectedNode = null;
}
