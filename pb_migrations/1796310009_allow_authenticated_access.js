/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const collections = [
        "users", "businesses", "locations", "roles",
        "business_memberships", "products", "orders", "order_items"
    ];

    // Any authenticated user can access every record across businesses.
    for (const name of collections) {
        const collection = app.findCollectionByNameOrId(name);
        collection.listRule = '@request.auth.id != ""';
        collection.viewRule = '@request.auth.id != ""';
        collection.createRule = '@request.auth.id != ""';
        collection.updateRule = '@request.auth.id != ""';
        collection.deleteRule = '@request.auth.id != ""';
        app.save(collection);
    }
}, (app) => {
    const collections = [
        "users", "businesses", "locations", "roles",
        "business_memberships", "products", "orders", "order_items"
    ];

    for (const name of collections) {
        const collection = app.findCollectionByNameOrId(name);
        collection.listRule = name === "users" ? "id = @request.auth.id" : null;
        collection.viewRule = name === "users" ? "id = @request.auth.id" : null;
        collection.createRule = null;
        collection.updateRule = null;
        collection.deleteRule = null;
        app.save(collection);
    }
});
