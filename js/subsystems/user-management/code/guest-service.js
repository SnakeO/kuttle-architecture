// ============================================================
// GuestService - C4 Code Level View
// ============================================================

import { registerView } from '../../../core/registry.js';

const data = {
    className: 'GuestService',
    filePath: 'app/Services/User/GuestService.php',
    dependencies: ['CartItemService', 'User', 'Cart', 'ProducedProduct'],
    methods: [
        { name: 'transferOwnershipToUserAndDelete', params: 'User $guest, User $toUser', returns: 'void', description: 'Migrate all guest data to user, then soft delete guest' }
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
    }
    class CartItemService {
        <<dependency>>
    }
    class User {
        <<model>>
        +carts()
        +producedProducts()
    }
    class Cart {
        <<model>>
        +items()
    }
    ${data.className} --> CartItemService : copies items
    ${data.className} --> User : transfers ownership
    ${data.className} --> Cart : migrates carts`;
}

registerView('guest-service-code', {
    level: 4,
    parentId: 'user-management',
    title: 'GuestService Class',
    description: 'Handles the migration of guest account data to registered user accounts.',
    keyInsights: [
        'Single method: transferOwnershipToUserAndDelete()',
        'Cart merging: copies items if both users have active carts',
        'Bulk transfer: updates user_id on carts and producedProducts',
        'Uses CartItemService to copy items between carts',
        'Soft deletes guest after transfer completes',
        'Called automatically during guest login conversion'
    ],
    generator: generateDiagram,
    data
});
