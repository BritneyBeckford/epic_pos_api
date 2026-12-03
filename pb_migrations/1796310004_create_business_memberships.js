/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const businessesCollection = app.findCollectionByNameOrId("businesses");
    const locationsCollection = app.findCollectionByNameOrId("locations");
    const rolesCollection = app.findCollectionByNameOrId("roles");
    const usersCollection = app.findCollectionByNameOrId("users");
    // Locked until tenant-aware routes and permission rules are implemented.
    const collection = new Collection({
        "type": "base",
        "name": "business_memberships",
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
                "type": "relation",
                "name": "user",
                "collectionId": usersCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "relation",
                "name": "location",
                "collectionId": locationsCollection.id,
                "required": false,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "relation",
                "name": "role",
                "collectionId": rolesCollection.id,
                "required": false,
                "maxSelect": 1,
                "cascadeDelete": false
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
            "CREATE UNIQUE INDEX idx_memberships_business_user ON business_memberships (business, user)",
            "CREATE INDEX idx_memberships_location ON business_memberships (location)"
        ]
    });
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("business_memberships"));
});
