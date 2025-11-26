// ============================================================
// Core Application - Rendering, Navigation, Events
// ============================================================

import {
    registry,
    getView,
    getParent,
    getClickableNodes,
    getSubsystems,
    buildNavigationStack
} from './registry.js';
import { state, setCurrentView, setNavigationStack, clearSelectedNode } from './state.js';
import { appConfig } from '../config.js';

// ============================================================
// Navigation
// ============================================================
function goUp() {
    const parent = getParent(state.currentView);
    if (parent) {
        window.navigateTo(parent);
    }
}

// ============================================================
// Flow Selector - Interactive flow highlighting
// ============================================================

function extractNodeId(elementId) {
    // Extract nodeId from Mermaid's generated ID like "flowchart-makeCtrl-123"
    const match = elementId.match(/flowchart-(\w+)-\d+/);
    return match ? match[1] : elementId;
}

// Cache the working edge selector to avoid repeated discovery
let cachedEdgeSelector = null;

function getEdgeElements(container, logDiscovery = false) {
    // Try multiple selectors for different Mermaid versions
    const selectors = [
        '.edgePath',           // Older Mermaid
        '.edge',               // Some versions
        '.flowchart-link',     // Newer versions
        'g.edgePaths > g',     // Container children
        'path.flowchart-link', // Direct path elements
        '.edgeLabel',          // Edge labels (might help find edge container)
    ];

    // If we have a cached selector, try it first
    if (cachedEdgeSelector) {
        const elements = container.querySelectorAll(cachedEdgeSelector);
        if (elements.length > 0) {
            return elements;
        }
        // Cache invalid, reset
        cachedEdgeSelector = null;
    }

    for (const selector of selectors) {
        const elements = container.querySelectorAll(selector);
        if (elements.length > 0) {
            cachedEdgeSelector = selector;
            if (logDiscovery) {
                console.log('Found edges with selector:', selector, 'count:', elements.length);
            }
            return elements;
        }
    }

    // Debug: log all g elements and path elements to discover the pattern
    if (logDiscovery) {
        console.log('No edges found with known selectors. Debugging SVG structure...');
        console.log('All g classes:', [...container.querySelectorAll('g')].map(g => g.className?.baseVal || g.id).filter(Boolean).slice(0, 30));
        console.log('All path parents:', [...container.querySelectorAll('path')].map(p => p.parentElement?.className?.baseVal).filter(Boolean).slice(0, 30));
    }

    return [];
}

function parseEdgesFromSvg(container) {
    const edgeElements = getEdgeElements(container);
    const edges = [];

    edgeElements.forEach((edge) => {
        // Try to parse edge ID patterns
        // Mermaid uses patterns like: L-nodeA-nodeB-0 or L_nodeA_nodeB_0
        const id = edge.id || '';

        // Pattern: L-from-to-index or L_from_to_index
        const match = id.match(/^L[-_](\w+)[-_](\w+)[-_]\d+$/);
        if (match) {
            edges.push({ from: match[1], to: match[2], element: edge });
        }
    });

    return edges;
}

function applyFlowHighlight(flows, selectedFlow) {
    const container = document.getElementById('mermaid-diagram');
    const flow = flows[selectedFlow];

    if (!flow) return;

    // Get all edge labels (separate from edge paths in Mermaid SVG structure)
    const allEdgeLabels = container.querySelectorAll('.edgeLabel');

    if (selectedFlow === 'all' || flow.nodes.includes('*')) {
        // Remove all dimming and highlighting
        container.querySelectorAll('.node-dimmed, .edge-dimmed, .edge-active, .label-dimmed, .label-active').forEach(el => {
            el.classList.remove('node-dimmed', 'edge-dimmed', 'edge-active', 'label-dimmed', 'label-active');
        });
        container.querySelectorAll('.node-active').forEach(el => {
            el.classList.remove('node-active');
        });
        return;
    }

    // Get all node elements
    const allNodes = container.querySelectorAll('g[id*="flowchart-"]');

    // Apply dimming to nodes
    allNodes.forEach(node => {
        const nodeId = extractNodeId(node.id);
        if (flow.nodes.includes(nodeId)) {
            node.classList.remove('node-dimmed');
            node.classList.add('node-active');
        } else {
            node.classList.add('node-dimmed');
            node.classList.remove('node-active');
        }
    });

    // Apply highlighting to edges using auto-detected edge data
    const parsedEdges = parseEdgesFromSvg(container);

    parsedEdges.forEach(edge => {
        const edgeKey = `${edge.from}->${edge.to}`;

        if (flow.edges && flow.edges.includes(edgeKey)) {
            edge.element.classList.remove('edge-dimmed');
            edge.element.classList.add('edge-active');
        } else {
            edge.element.classList.add('edge-dimmed');
            edge.element.classList.remove('edge-active');
        }
    });

    // Also dim any edges not parsed (fallback)
    const edgeElements = getEdgeElements(container);
    const parsedIds = new Set(parsedEdges.map(e => e.element.id || e.element));
    edgeElements.forEach(el => {
        if (!parsedIds.has(el.id || el) && !el.classList.contains('edge-active')) {
            el.classList.add('edge-dimmed');
        }
    });

    // Handle edge labels using index-based matching
    // Mermaid creates 2 label elements per edge (background + text), so labels = 2x edges
    const edgePathArray = Array.from(edgeElements);
    const labelArray = Array.from(allEdgeLabels);

    // Apply status to labels - each edge corresponds to 2 consecutive labels
    labelArray.forEach((label, labelIndex) => {
        // Edge index is label index divided by 2 (integer division)
        const edgeIndex = Math.floor(labelIndex / 2);
        const correspondingEdge = edgePathArray[edgeIndex];
        const isActive = correspondingEdge && correspondingEdge.classList.contains('edge-active');

        if (isActive) {
            label.classList.remove('label-dimmed');
            label.classList.add('label-active');
        } else {
            label.classList.add('label-dimmed');
            label.classList.remove('label-active');
        }
    });
}

function setupNodeHoverHighlight() {
    const container = document.getElementById('mermaid-diagram');
    const allNodes = container.querySelectorAll('g[id*="flowchart-"]');

    // Auto-detect edges from SVG structure
    const parsedEdges = parseEdgesFromSvg(container);

    allNodes.forEach(node => {
        const nodeId = extractNodeId(node.id);

        node.addEventListener('mouseenter', () => {
            let matchCount = 0;
            parsedEdges.forEach(edge => {
                if (edge.from === nodeId || edge.to === nodeId) {
                    edge.element.classList.add('edge-hover');
                    matchCount++;
                }
            });
        });

        node.addEventListener('mouseleave', () => {
            const edgeElements = getEdgeElements(container);
            edgeElements.forEach(edge => {
                edge.classList.remove('edge-hover');
            });
        });
    });
}

function renderFlowSelector(config) {
    const selectorContainer = document.getElementById('flow-selector');
    const dropdown = document.getElementById('flow-dropdown');

    if (config.flows && Object.keys(config.flows).length > 0) {
        // Populate dropdown
        dropdown.innerHTML = Object.entries(config.flows)
            .map(([key, flow]) => `<option value="${key}">${flow.label}</option>`)
            .join('');

        // Show selector
        selectorContainer.style.display = 'flex';

        // Add change handler for flow highlighting
        dropdown.onchange = () => applyFlowHighlight(config.flows, dropdown.value);
    } else {
        selectorContainer.style.display = 'none';
    }
}

function setupLayoutToggle() {
    const container = document.getElementById('layout-toggle');
    if (!container) return;

    const buttons = container.querySelectorAll('.layout-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const direction = btn.dataset.direction;
            // Save per-view layout direction
            state.layoutDirections[state.currentView] = direction;

            // Update active state
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Re-render diagram with new direction
            renderView();
        });
    });
}

function syncLayoutToggleState() {
    const buttons = document.querySelectorAll('#layout-toggle .layout-btn');
    const useHorizontal = state.currentView === 'async-jobs' || state.currentView === 'infrastructure' || state.currentView === 'frontend-ui';
    const defaultDirection = useHorizontal ? 'LR' : 'TB';
    const currentDirection = state.layoutDirections[state.currentView] || defaultDirection;

    buttons.forEach(btn => {
        if (btn.dataset.direction === currentDirection) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function setupZoomControls() {
    const zoomIn = document.getElementById('zoom-in');
    const zoomOut = document.getElementById('zoom-out');
    const zoomReset = document.getElementById('zoom-reset');
    const zoomLevelDisplay = document.getElementById('zoom-level');
    const diagram = document.getElementById('mermaid-diagram');

    const ZOOM_STEP = 0.25;
    const MIN_ZOOM = 0.25;
    const MAX_ZOOM = 3;

    function updateZoom() {
        diagram.style.transform = `scale(${state.zoomLevel})`;
        zoomLevelDisplay.textContent = Math.round(state.zoomLevel * 100) + '%';
    }

    zoomIn.addEventListener('click', () => {
        state.zoomLevel = Math.min(MAX_ZOOM, state.zoomLevel + ZOOM_STEP);
        updateZoom();
    });

    zoomOut.addEventListener('click', () => {
        state.zoomLevel = Math.max(MIN_ZOOM, state.zoomLevel - ZOOM_STEP);
        updateZoom();
    });

    zoomReset.addEventListener('click', () => {
        state.zoomLevel = 1;
        updateZoom();
    });
}

// ============================================================
// Rendering
// ============================================================

function renderKeyInsights(config) {
    const container = document.getElementById('key-insights');
    const list = document.getElementById('insights-list');

    if (config.keyInsights && config.keyInsights.length > 0) {
        list.innerHTML = config.keyInsights.map(insight => `<li>${insight}</li>`).join('');
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}

async function renderErDiagram(config) {
    const container = document.getElementById('er-section');
    const title = document.getElementById('er-title');
    const diagram = document.getElementById('er-diagram');

    if (config.erDiagram) {
        title.textContent = config.erTitle || 'Data Model';
        try {
            const { svg } = await mermaid.render('er-svg-' + Date.now(), config.erDiagram);
            diagram.innerHTML = svg;
            container.style.display = 'block';
        } catch (e) {
            console.error('ER Diagram render error:', e);
            diagram.innerHTML = `<pre style="color: var(--color-api)">Error: ${e.message}</pre>`;
            container.style.display = 'block';
        }
    } else {
        container.style.display = 'none';
    }
}

async function renderSequences(config) {
    const container = document.getElementById('sequences-section');
    const list = document.getElementById('sequences-list');

    if (config.sequences && config.sequences.length > 0) {
        list.innerHTML = '';

        for (const seq of config.sequences) {
            const item = document.createElement('div');
            item.className = 'sequence-item';

            const titleEl = document.createElement('h4');
            titleEl.textContent = seq.title;
            item.appendChild(titleEl);

            const descEl = document.createElement('p');
            descEl.textContent = seq.description;
            item.appendChild(descEl);

            const diagramContainer = document.createElement('div');
            diagramContainer.className = 'sequence-diagram';

            try {
                const { svg } = await mermaid.render('seq-svg-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9), seq.diagram);
                diagramContainer.innerHTML = svg;
            } catch (e) {
                console.error('Sequence render error:', e);
                diagramContainer.innerHTML = `<pre style="color: var(--color-api)">Error: ${e.message}</pre>`;
            }

            item.appendChild(diagramContainer);
            list.appendChild(item);
        }

        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}

// ============================================================
// Quick Reference - Dynamic Content
// ============================================================
const defaultQuickReference = `
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-person)"></div>
        <span>Person/Actor</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-system)"></div>
        <span>System</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-external)"></div>
        <span>External</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-frontend)"></div>
        <span>Frontend</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-controller)"></div>
        <span>Controller</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-service)"></div>
        <span>Service</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-database)"></div>
        <span>Database</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-queue)"></div>
        <span>Queue/Async</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: var(--color-model)"></div>
        <span>Model</span>
    </div>
`;

const infrastructureQuickReference = `
    <div class="legend-item">
        <div class="legend-color" style="background: #ff9900"></div>
        <span>Edge / Compute</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: #3b48cc"></div>
        <span>Storage / Data</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: #ff4f8b"></div>
        <span>Messaging</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: #8c4fff"></div>
        <span>Network</span>
    </div>
    <div class="legend-item">
        <div class="legend-color" style="background: #759c00"></div>
        <span>Monitoring</span>
    </div>
    <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border-color);">
        <div class="legend-item" style="font-weight: 600; margin-bottom: 8px;">
            <span>AWS Services</span>
        </div>
        <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.6;">
            CloudFront CDN<br/>
            API Gateway<br/>
            Lambda (x3)<br/>
            S3 Buckets<br/>
            RDS + Proxy<br/>
            ElastiCache Redis<br/>
            SQS Queues<br/>
            EventBridge<br/>
            CloudWatch
        </div>
    </div>
`;

function updateQuickReference(viewId) {
    const legendContainer = document.querySelector('.sidebar-section .legend');
    const titleElement = document.querySelector('.sidebar-section:nth-child(2) .sidebar-title');

    if (viewId === 'infrastructure') {
        titleElement.textContent = 'AWS Resources';
        legendContainer.innerHTML = infrastructureQuickReference;
    } else {
        titleElement.textContent = 'Quick Reference';
        legendContainer.innerHTML = defaultQuickReference;
    }
}

async function renderView() {
    const config = getView(state.currentView);
    if (!config) {
        console.error('View not found:', state.currentView);
        return;
    }

    // Update header
    document.getElementById('diagram-level').textContent = `Level ${config.level}`;
    document.getElementById('diagram-title').textContent = config.title;
    document.getElementById('diagram-description').textContent = config.description;

    // Render Key Insights
    renderKeyInsights(config);

    // Update Quick Reference based on current view
    updateQuickReference(state.currentView);

    // Generate and render main diagram
    let diagramCode = config.generator();
    const container = document.getElementById('mermaid-diagram');

    // Apply per-view layout direction from state
    const useHorizontal = state.currentView === 'async-jobs' || state.currentView === 'infrastructure' || state.currentView === 'frontend-ui';
    const defaultDirection = useHorizontal ? 'LR' : 'TB';
    const direction = state.layoutDirections[state.currentView] || defaultDirection;
    diagramCode = diagramCode.replace(/^graph\s+(TB|TD|LR|RL|BT)/m, `graph ${direction}`);

    try {
        const { svg } = await mermaid.render('mermaid-svg-' + Date.now(), diagramCode);
        container.innerHTML = svg;

        // Add click handlers for navigation
        const nodeMap = getClickableNodes(state.currentView);
        Object.entries(nodeMap).forEach(([nodeId, targetView]) => {
            // Try multiple selector patterns for Mermaid compatibility
            // Note: Nodes inside subgraphs have IDs like flowchart-SubgraphName-nodeId-123
            const selectors = [
                `g[id*="-${nodeId}-"]`,               // Subgraph-scoped: -nodeId- anywhere
                `[id*="flowchart-${nodeId}-"]`,       // Standard: flowchart-nodeId-123
                `[id^="flowchart-${nodeId}"]`,        // Starts with: flowchart-nodeId
                `g[id*="${nodeId}"]`,                 // Any g containing nodeId
                `.node[id*="${nodeId}"]`,             // Node class with ID containing nodeId
                `[id="${nodeId}"]`                    // Exact match
            ];

            let nodeEl = null;
            for (const selector of selectors) {
                nodeEl = container.querySelector(selector);
                if (nodeEl) break;
            }

            if (nodeEl) {
                nodeEl.style.cursor = 'pointer';
                nodeEl.classList.add('clickable-node');
                nodeEl.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.navigateTo(targetView);
                });
            }
        });

        // Set up global hover highlighting for all diagrams
        setupNodeHoverHighlight();

        // Render flow selector if this view has flows defined
        renderFlowSelector(config);

        // Reset zoom level for new view
        state.zoomLevel = 1;
        container.style.transform = 'scale(1)';
        document.getElementById('zoom-level').textContent = '100%';

        // Sync layout toggle buttons with current view's direction
        syncLayoutToggleState();
    } catch (e) {
        console.error('Mermaid render error:', e);
        container.innerHTML = `<pre style="color: var(--color-api)">Error rendering diagram: ${e.message}</pre>`;
    }

    // Render ER Diagram (if available)
    await renderErDiagram(config);

    // Render Sequences (if available)
    await renderSequences(config);
}

function updateBreadcrumb() {
    const breadcrumb = document.getElementById('breadcrumb');
    breadcrumb.innerHTML = state.navigationStack.map((viewId, index) => {
        const config = getView(viewId);
        const isActive = index === state.navigationStack.length - 1;
        const separator = index < state.navigationStack.length - 1 ? '<span class="breadcrumb-separator">/</span>' : '';
        return `<span class="breadcrumb-item ${isActive ? 'active' : ''}" onclick="window.navigateTo('${viewId}')">${config.title}</span>${separator}`;
    }).join('');
}

function updateNavTree() {
    const navTree = document.getElementById('nav-tree');
    const subsystems = getSubsystems();

    // Helper to check if current view is in a branch
    const isInBranch = (viewIds) => viewIds.includes(state.currentView);

    // Separate frontend and backend subsystems by parentViewId
    const frontendSubsystems = subsystems.filter(s => s.parentViewId === 'containers');
    const backendSubsystems = subsystems.filter(s => s.parentViewId === 'web-api-components');

    // Build frontend subsystem items (appear as siblings to C3: Web API)
    const frontendItems = frontendSubsystems.map(sub => {
        // Get child views (page drill-downs)
        const childViews = Object.keys(registry.views).filter(viewId => registry.hierarchy[viewId] === sub.id);
        const allSubViews = [sub.id, ...childViews];
        const isExpanded = isInBranch(allSubViews);

        if (!sub.implemented) {
            return `
                <li class="nav-item">
                    <a class="nav-link" style="opacity: 0.5; cursor: not-allowed;">
                        <span class="icon c3"></span>
                        <span>${sub.name}</span>
                        <span class="placeholder-badge">soon</span>
                    </a>
                </li>
            `;
        }

        const childItems = childViews.map(viewId => {
            const view = getView(viewId);
            return `
                <li class="nav-item">
                    <a class="nav-link ${state.currentView === viewId ? 'active' : ''}" onclick="window.navigateTo('${viewId}')">
                        <span class="icon c3"></span>
                        <span>${view.title}</span>
                    </a>
                </li>
            `;
        }).join('');

        return `
            <li class="nav-item ${isExpanded ? 'expanded' : ''}">
                <a class="nav-link ${state.currentView === sub.id ? 'active' : ''}" onclick="window.navigateTo('${sub.id}')">
                    <span class="icon c3"></span>
                    <span>${sub.name}</span>
                    ${childViews.length > 0 ? '<span class="nav-toggle">▶</span>' : ''}
                </a>
                ${childViews.length > 0 ? `<ul class="nav-children">${childItems}</ul>` : ''}
            </li>
        `;
    }).join('');

    // Build backend subsystem items dynamically
    const subsystemItems = backendSubsystems.map(sub => {
        // Only show code views if showCodeLevel is enabled
        const codeViews = appConfig.showCodeLevel
            ? Object.keys(registry.views).filter(viewId => registry.hierarchy[viewId] === sub.id)
            : [];
        const allSubViews = [sub.id, ...codeViews];
        const isExpanded = isInBranch(allSubViews);

        if (!sub.implemented) {
            return `
                <li class="nav-item">
                    <a class="nav-link" style="opacity: 0.5; cursor: not-allowed;">
                        <span class="icon c3" style="opacity: 0.3;"></span>
                        <span>${sub.name}</span>
                        <span class="placeholder-badge">soon</span>
                    </a>
                </li>
            `;
        }

        const codeItems = codeViews.map(viewId => {
            const view = getView(viewId);
            return `
                <li class="nav-item">
                    <a class="nav-link ${state.currentView === viewId ? 'active' : ''}" onclick="window.navigateTo('${viewId}')">
                        <span class="icon c4"></span>
                        <span>${view.title.replace(' Class', '')}</span>
                    </a>
                </li>
            `;
        }).join('');

        return `
            <li class="nav-item ${isExpanded ? 'expanded' : ''}">
                <a class="nav-link ${state.currentView === sub.id ? 'active' : ''}" onclick="window.navigateTo('${sub.id}')">
                    <span class="icon c3"></span>
                    <span>${sub.name}</span>
                    ${codeViews.length > 0 ? '<span class="nav-toggle">▶</span>' : ''}
                </a>
                ${codeViews.length > 0 ? `<ul class="nav-children">${codeItems}</ul>` : ''}
            </li>
        `;
    }).join('');

    // Build placeholder items for unregistered subsystems
    const placeholderSubsystems = [
        'User Management',
        'Product Creation',
        'Orders & Fulfillment',
        'Search & Discovery',
        'Email & Notifications',
    ].filter(name => !subsystems.some(s => s.name === name));

    const placeholderItems = placeholderSubsystems.map(name => `
        <li class="nav-item">
            <a class="nav-link" style="opacity: 0.5; cursor: not-allowed;">
                <span class="icon c3" style="opacity: 0.3;"></span>
                <span>${name}</span>
                <span class="placeholder-badge">soon</span>
            </a>
        </li>
    `).join('');

    // Track all frontend descendants for branch expansion
    const frontendDescendants = frontendSubsystems.flatMap(sub => {
        const childViews = Object.keys(registry.views).filter(viewId => registry.hierarchy[viewId] === sub.id);
        return [sub.id, ...childViews];
    });

    // All views that are under web-api-components (backend only)
    const webApiChildren = ['web-api-components', ...backendSubsystems.map(s => s.id)];
    const allWebApiDescendants = [...webApiChildren];
    backendSubsystems.forEach(sub => {
        Object.keys(registry.views).filter(v => registry.hierarchy[v] === sub.id).forEach(v => allWebApiDescendants.push(v));
    });

    // All views under containers (includes both frontend and backend branches)
    const containersDescendants = ['containers', ...frontendDescendants, ...allWebApiDescendants];

    navTree.innerHTML = `
        <li class="nav-item ${state.currentView === 'system-context' ? 'expanded' : ''}">
            <a class="nav-link ${state.currentView === 'system-context' ? 'active' : ''}" onclick="window.navigateTo('system-context')">
                <span class="icon c1"></span>
                <span>C1: System Context</span>
            </a>
        </li>
        <li class="nav-item ${isInBranch(containersDescendants) ? 'expanded' : ''}">
            <a class="nav-link ${state.currentView === 'containers' ? 'active' : ''}" onclick="window.navigateTo('containers')">
                <span class="icon c2"></span>
                <span>C2: Containers</span>
                <span class="nav-toggle">▶</span>
            </a>
            <ul class="nav-children">
                ${frontendItems}
                <li class="nav-item ${isInBranch(allWebApiDescendants) ? 'expanded' : ''}">
                    <a class="nav-link ${state.currentView === 'web-api-components' ? 'active' : ''}" onclick="window.navigateTo('web-api-components')">
                        <span class="icon c3"></span>
                        <span>C3: Web API</span>
                        <span class="nav-toggle">▶</span>
                    </a>
                    <ul class="nav-children">
                        ${subsystemItems}
                        ${placeholderItems}
                    </ul>
                </li>
            </ul>
        </li>
        <li class="nav-item ${state.currentView === 'infrastructure' ? 'expanded' : ''}">
            <a class="nav-link ${state.currentView === 'infrastructure' ? 'active' : ''}" onclick="window.navigateTo('infrastructure')">
                <span class="icon c2"></span>
                <span>Infrastructure</span>
            </a>
        </li>
    `;
}

// ============================================================
// Detail Panel
// ============================================================
function closeDetailPanel() {
    const panel = document.getElementById('detail-panel');
    panel.classList.remove('open');
    clearSelectedNode();
}

window.closeDetailPanel = closeDetailPanel;

// ============================================================
// Global Navigation Function
// ============================================================
window.navigateTo = function(viewId) {
    const cleanViewId = String(viewId).replace(/['"]/g, '').trim();
    const view = getView(cleanViewId);

    if (view) {
        setNavigationStack(buildNavigationStack(cleanViewId));
        setCurrentView(cleanViewId);
        renderView();
        updateBreadcrumb();
        updateNavTree();
        closeDetailPanel();
    } else {
        console.error('View not found:', cleanViewId);
    }
};

// ============================================================
// Event Handlers
// ============================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (state.selectedNode) {
            closeDetailPanel();
        } else {
            goUp();
        }
    }
});

// ============================================================
// Initialization
// ============================================================
export function initApp() {
    // Initialize Mermaid
    mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        themeVariables: {
            primaryColor: '#3fb950',
            primaryTextColor: '#e6edf3',
            primaryBorderColor: '#238636',
            lineColor: '#8b949e',
            secondaryColor: '#161b22',
            tertiaryColor: '#21262d',
            background: '#0d1117',
            mainBkg: '#161b22',
            nodeBorder: '#30363d',
            clusterBkg: '#21262d',
            clusterBorder: '#30363d',
            titleColor: '#e6edf3',
            edgeLabelBackground: '#161b22'
        },
        flowchart: {
            htmlLabels: true,
            curve: 'basis'
        },
        securityLevel: 'loose'
    });

    // Setup layout toggle
    setupLayoutToggle();

    // Setup zoom controls
    setupZoomControls();

    // Initial render
    window.navigateTo('system-context');
}
