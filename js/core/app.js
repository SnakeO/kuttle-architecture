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

function applyFlowHighlight(flows, selectedFlow, allEdgesData) {
    const container = document.getElementById('mermaid-diagram');
    const flow = flows[selectedFlow];

    if (!flow) return;

    // Get all edge elements using helper
    const edgeElements = getEdgeElements(container);

    if (selectedFlow === 'all' || flow.nodes.includes('*')) {
        // Remove all dimming and highlighting
        container.querySelectorAll('.node-dimmed, .edge-dimmed, .edge-active').forEach(el => {
            el.classList.remove('node-dimmed', 'edge-dimmed', 'edge-active');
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

    // Apply highlighting to edges
    // Mermaid renders edges in order, so edgeElements[i] corresponds to allEdgesData[i]
    edgeElements.forEach((edge, index) => {
        if (allEdgesData && index < allEdgesData.length) {
            const edgeDef = allEdgesData[index];
            const edgeKey = `${edgeDef.from}->${edgeDef.to}`;

            if (flow.edges.includes(edgeKey)) {
                edge.classList.remove('edge-dimmed');
                edge.classList.add('edge-active');
            } else {
                edge.classList.add('edge-dimmed');
                edge.classList.remove('edge-active');
            }
        } else {
            // No edge data, just dim it
            edge.classList.add('edge-dimmed');
        }
    });
}

function setupNodeHoverHighlight(allEdgesData) {
    const container = document.getElementById('mermaid-diagram');
    const allNodes = container.querySelectorAll('g[id*="flowchart-"]');

    console.log('Setting up hover for', allNodes.length, 'nodes with', allEdgesData?.length || 0, 'edge definitions');

    // Debug: Log edge elements found using helper (with discovery logging)
    const initialEdgeElements = getEdgeElements(container, true);
    console.log('Found', initialEdgeElements.length, 'edge elements in DOM');

    allNodes.forEach(node => {
        const nodeId = extractNodeId(node.id);

        node.addEventListener('mouseenter', () => {
            // Query edges fresh each time using helper
            const edgeElements = getEdgeElements(container);

            let matchCount = 0;
            edgeElements.forEach((edge, index) => {
                if (allEdgesData && index < allEdgesData.length) {
                    const edgeDef = allEdgesData[index];
                    if (edgeDef.from === nodeId || edgeDef.to === nodeId) {
                        edge.classList.add('edge-hover');
                        matchCount++;
                    }
                }
            });
            if (matchCount > 0) {
                console.log('Highlighted', matchCount, 'edges for node:', nodeId);
            }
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

        // Set up hover highlighting
        if (config.allEdges) {
            setupNodeHoverHighlight(config.allEdges);
        }

        // Add change handler
        dropdown.onchange = () => applyFlowHighlight(config.flows, dropdown.value, config.allEdges || []);
    } else {
        selectorContainer.style.display = 'none';
    }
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

    // Generate and render main diagram
    const diagramCode = config.generator();
    const container = document.getElementById('mermaid-diagram');

    try {
        const { svg } = await mermaid.render('mermaid-svg-' + Date.now(), diagramCode);
        container.innerHTML = svg;

        // Add click handlers for navigation
        const nodeMap = getClickableNodes(state.currentView);
        Object.entries(nodeMap).forEach(([nodeId, targetView]) => {
            // Try multiple selector patterns for Mermaid compatibility
            const selectors = [
                `[id*="flowchart-${nodeId}-"]`,      // Standard: flowchart-nodeId-123
                `[id^="flowchart-${nodeId}"]`,       // Starts with: flowchart-nodeId
                `.node[id*="${nodeId}"]`,            // Node class with ID containing nodeId
                `g.node[id*="${nodeId}"]`,           // g.node containing nodeId
                `[id="${nodeId}"]`,                  // Exact match
                `g[id*="${nodeId}"]`                 // Any g containing nodeId
            ];

            let nodeEl = null;
            for (const selector of selectors) {
                nodeEl = container.querySelector(selector);
                if (nodeEl) {
                    console.log(`Found node ${nodeId} with selector: ${selector}, element id: ${nodeEl.id}`);
                    break;
                }
            }

            if (nodeEl) {
                nodeEl.style.cursor = 'pointer';
                nodeEl.classList.add('clickable-node');
                nodeEl.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.navigateTo(targetView);
                });
            } else {
                console.warn(`Could not find SVG element for node: ${nodeId}`);
                // Debug: log all g elements to help identify the pattern
                console.log('Available g elements:',
                    [...container.querySelectorAll('g[id]')].map(el => el.id).filter(id => id.includes('flowchart'))
                );
            }
        });

        // Render flow selector if this view has flows defined
        renderFlowSelector(config);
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

    // Build subsystem items dynamically
    const subsystemItems = subsystems.map(sub => {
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
        'Image Processing',
        'Search',
        'Email',
        'Broadcasting',
        'Jobs'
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

    // All views that are under web-api-components
    const webApiChildren = ['web-api-components', ...subsystems.map(s => s.id)];
    const allWebApiDescendants = [...webApiChildren];
    subsystems.forEach(sub => {
        Object.keys(registry.views).filter(v => registry.hierarchy[v] === sub.id).forEach(v => allWebApiDescendants.push(v));
    });

    // All views under containers
    const containersDescendants = ['containers', ...allWebApiDescendants];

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

    // Initial render
    window.navigateTo('system-context');
}
