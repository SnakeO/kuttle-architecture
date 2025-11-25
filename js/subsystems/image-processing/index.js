// ============================================================
// Image Processing Subsystem - Registration
// ============================================================

import { registerView, registerClickableNodes, registerSubsystem } from '../../core/registry.js';
import { data } from './data.js';
import { generateDiagram, flows } from './diagram.js';
import { config } from './config.js';
import { appConfig } from '../../config.js';

// Conditionally import C4 code views based on config
if (appConfig.showCodeLevel) {
    await import('./code/image-service.js');
    await import('./code/image-upscale-service.js');
    await import('./code/image-blurhash-service.js');
}

// Register this subsystem (for nav tree and C3 overview)
registerSubsystem('image-processing', 'Image Processing', 'web-api-components', true);

// Register the Image Processing component view
registerView('image-processing', {
    level: 3,
    parentId: 'web-api-components',
    title: config.title,
    description: config.description,
    keyInsights: config.keyInsights,
    sequences: config.sequences,
    flows: flows,
    generator: generateDiagram,
    data
});

// Conditionally register clickable nodes for code drill-down
if (appConfig.showCodeLevel) {
    registerClickableNodes('image-processing', {
        'imageSvc': 'image-service-code',
        'upscaleSvc': 'image-upscale-service-code',
        'blurhashSvc': 'image-blurhash-service-code'
    });
}
