import { C4_DATA } from './data.js';
import { viewConfig, navigationHierarchy, clickableNodes } from './config.js';

// ============================================================
// State Management
// ============================================================
let currentView = 'system-context';
let navigationStack = [];
let selectedNode = null;

// ============================================================
// Navigation
// ============================================================
function goUp() {
    const parent = navigationHierarchy[currentView];
    if (parent) {
        window.navigateTo(parent);
    }
}

// ============================================================
// Rendering
// ============================================================

// Render Key Insights section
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

// Render ER Diagram section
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

// Render Important Sequences section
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
                const { svg } = await mermaid.render('seq-svg-' + Date.now() + '-' + Math.random(), seq.diagram);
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
    const config = viewConfig[currentView];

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

        // Add click handlers for navigation (replaces unreliable Mermaid click callbacks)
        const nodeMap = clickableNodes[currentView] || {};
        Object.entries(nodeMap).forEach(([nodeId, targetView]) => {
            // Mermaid generates nodes with IDs like "flowchart-nodeId-0" or just the nodeId
            const selectors = [
                `[id*="flowchart-${nodeId}-"]`,
                `[id="${nodeId}"]`,
                `g[id*="${nodeId}"]`
            ];

            for (const selector of selectors) {
                const nodeEl = container.querySelector(selector);
                if (nodeEl) {
                    nodeEl.style.cursor = 'pointer';
                    nodeEl.classList.add('clickable-node');
                    nodeEl.addEventListener('click', (e) => {
                        e.stopPropagation();
                        window.navigateTo(targetView);
                    });
                    break;
                }
            }
        });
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
    breadcrumb.innerHTML = navigationStack.map((viewId, index) => {
        const config = viewConfig[viewId];
        const isActive = index === navigationStack.length - 1;
        const separator = index < navigationStack.length - 1 ? '<span class="breadcrumb-separator">/</span>' : '';
        return `<span class="breadcrumb-item ${isActive ? 'active' : ''}" onclick="window.navigateTo('${viewId}')">${config.title}</span>${separator}`;
    }).join('');
}

function updateNavTree() {
    const navTree = document.getElementById('nav-tree');
    navTree.innerHTML = `
        <li class="nav-item ${currentView === 'system-context' ? 'expanded' : ''}">
            <a class="nav-link ${currentView === 'system-context' ? 'active' : ''}" onclick="window.navigateTo('system-context')">
                <span class="icon c1"></span>
                <span>C1: System Context</span>
            </a>
        </li>
        <li class="nav-item ${['containers', 'web-api-components', 'shopping-checkout', 'cart-service-code', 'stripe-service-code', 'coupon-service-code'].includes(currentView) ? 'expanded' : ''}">
            <a class="nav-link ${currentView === 'containers' ? 'active' : ''}" onclick="window.navigateTo('containers')">
                <span class="icon c2"></span>
                <span>C2: Containers</span>
                <span class="nav-toggle">▶</span>
            </a>
            <ul class="nav-children">
                <li class="nav-item ${['web-api-components', 'shopping-checkout', 'cart-service-code', 'stripe-service-code', 'coupon-service-code'].includes(currentView) ? 'expanded' : ''}">
                    <a class="nav-link ${currentView === 'web-api-components' ? 'active' : ''}" onclick="window.navigateTo('web-api-components')">
                        <span class="icon c3"></span>
                        <span>C3: Web API</span>
                        <span class="nav-toggle">▶</span>
                    </a>
                    <ul class="nav-children">
                        <li class="nav-item ${['shopping-checkout', 'cart-service-code', 'stripe-service-code', 'coupon-service-code'].includes(currentView) ? 'expanded' : ''}">
                            <a class="nav-link ${currentView === 'shopping-checkout' ? 'active' : ''}" onclick="window.navigateTo('shopping-checkout')">
                                <span class="icon c3"></span>
                                <span>Shopping & Checkout</span>
                                <span class="nav-toggle">▶</span>
                            </a>
                            <ul class="nav-children">
                                <li class="nav-item">
                                    <a class="nav-link ${currentView === 'cart-service-code' ? 'active' : ''}" onclick="window.navigateTo('cart-service-code')">
                                        <span class="icon c4"></span>
                                        <span>CartService</span>
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link ${currentView === 'stripe-service-code' ? 'active' : ''}" onclick="window.navigateTo('stripe-service-code')">
                                        <span class="icon c4"></span>
                                        <span>StripeService</span>
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link ${currentView === 'coupon-service-code' ? 'active' : ''}" onclick="window.navigateTo('coupon-service-code')">
                                        <span class="icon c4"></span>
                                        <span>CouponService</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" style="opacity: 0.5; cursor: not-allowed;">
                                <span class="icon c3" style="opacity: 0.3;"></span>
                                <span>User Management</span>
                                <span class="placeholder-badge">soon</span>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" style="opacity: 0.5; cursor: not-allowed;">
                                <span class="icon c3" style="opacity: 0.3;"></span>
                                <span>Product Creation</span>
                                <span class="placeholder-badge">soon</span>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" style="opacity: 0.5; cursor: not-allowed;">
                                <span class="icon c3" style="opacity: 0.3;"></span>
                                <span>Orders & Fulfillment</span>
                                <span class="placeholder-badge">soon</span>
                            </a>
                        </li>
                    </ul>
                </li>
            </ul>
        </li>
    `;
}

// ============================================================
// Detail Panel
// ============================================================
function showDetailPanel(nodeId) {
    const panel = document.getElementById('detail-panel');
    const content = document.getElementById('detail-content');
    const title = document.getElementById('detail-title');

    // Check for code-level details
    if (C4_DATA.code[nodeId]) {
        const service = C4_DATA.code[nodeId];
        title.textContent = service.className;
        content.innerHTML = `
            <div class="detail-section">
                <div class="detail-section-title">Type</div>
                <span class="detail-tag">Service</span>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">Description</div>
                <p class="detail-text">${service.description}</p>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">File Path</div>
                <code class="detail-file-path">${service.filePath}</code>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">Dependencies</div>
                <p class="detail-text">${service.dependencies.join(', ')}</p>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">Methods</div>
                ${service.methods.map(m => `
                    <div class="detail-method">
                        <span class="detail-method-name">${m.name}</span><span class="detail-method-params">(${m.params})</span>: <span class="detail-method-return">${m.returns}</span>
                        <div style="margin-top: 4px; color: var(--text-secondary); font-size: 11px;">${m.description}</div>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (C4_DATA.nodeDetails[nodeId]) {
        const details = C4_DATA.nodeDetails[nodeId];
        title.textContent = details.title;
        content.innerHTML = `
            <div class="detail-section">
                <div class="detail-section-title">Type</div>
                <span class="detail-tag">${details.type}</span>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">Description</div>
                <p class="detail-text">${details.description}</p>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">Technology</div>
                <p class="detail-text">${details.technology}</p>
            </div>
            <div class="detail-section">
                <div class="detail-section-title">File Path</div>
                <code class="detail-file-path">${details.filePath}</code>
            </div>
            ${details.endpoints ? `
            <div class="detail-section">
                <div class="detail-section-title">Endpoints</div>
                ${details.endpoints.map(e => `<div class="detail-method">${e}</div>`).join('')}
            </div>
            ` : ''}
            ${details.dependencies ? `
            <div class="detail-section">
                <div class="detail-section-title">Dependencies</div>
                <p class="detail-text">${details.dependencies.join(', ')}</p>
            </div>
            ` : ''}
        `;
    } else {
        return;
    }

    panel.classList.add('open');
    selectedNode = nodeId;
}

function closeDetailPanel() {
    const panel = document.getElementById('detail-panel');
    panel.classList.remove('open');
    selectedNode = null;
}

// Make closeDetailPanel globally available
window.closeDetailPanel = closeDetailPanel;

// ============================================================
// Event Handlers
// ============================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (selectedNode) {
            closeDetailPanel();
        } else {
            goUp();
        }
    }
});

// Make navigateTo globally available for Mermaid click handlers
// MUST be set BEFORE mermaid.initialize
window.navigateTo = function(viewId) {
    // Handle both quoted and unquoted arguments from Mermaid
    const cleanViewId = String(viewId).replace(/['"]/g, '').trim();
    if (viewConfig[cleanViewId]) {
        // Build navigation stack
        navigationStack = [];
        let current = cleanViewId;
        while (current) {
            navigationStack.unshift(current);
            current = navigationHierarchy[current];
        }

        currentView = cleanViewId;
        renderView();
        updateBreadcrumb();
        updateNavTree();
        closeDetailPanel();
    }
};

// ============================================================
// Initialization
// ============================================================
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
