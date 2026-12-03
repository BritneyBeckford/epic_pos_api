/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const businessesCollection = app.findCollectionByNameOrId("businesses");
    // Locked until tenant-aware routes and permission rules are implemented.
    // Permission keys and enforcement are deferred; do not infer access from a role name.
    const collection = new Collection({
        "type": "base",
        "name": "roles",
        "listRule": null,
        "viewRule": null,
        "createRule": null,
        "updateRule": null,
        "deleteRule": null,
        "fields": [
            {
                "type": "relation",
                "name": "business",
                "collectionId": businessesCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "text",
                "name": "name",
                "required": true,
                "max": 80
            },
            {
                "type": "json",
                "name": "permissions",
                "maxSize": 8192
            },
            {
                "type": "bool",
                "name": "active"
            },
            {
                "type": "autodate",
                "name": "created",
                "onCreate": true,
                "onUpdate": false
            },
            {
                "type": "autodate",
                "name": "updated",
                "onCreate": true,
                "onUpdate": true
            }
        ],
        "indexes": [
            "CREATE UNIQUE INDEX idx_roles_business_name ON roles (business, name)"
        ]
    });
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("roles"));
});
