/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const usersCollection = app.findCollectionByNameOrId("users");
    // Locked until tenant-aware routes and permission rules are implemented.
    const collection = new Collection({
        "type": "base",
        "name": "businesses",
        "listRule": null,
        "viewRule": null,
        "createRule": null,
        "updateRule": null,
        "deleteRule": null,
        "fields": [
            {
                "type": "text",
                "name": "name",
                "required": true,
                "max": 160
            },
            {
                "type": "select",
                "name": "businessType",
                "values": [
                    "restaurant"
                ],
                "maxSelect": 1,
                "required": true
            },
            {
                "type": "relation",
                "name": "owner",
                "collectionId": usersCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "email",
                "name": "contactEmail"
            },
            {
                "type": "text",
                "name": "contactPhone",
                "required": false,
                "max": 40
            },
            {
                "type": "text",
                "name": "currency",
                "required": true,
                "min": 3,
                "max": 3,
                "pattern": "^[A-Z]{3}$"
            },
            {
                "type": "text",
                "name": "timezone",
                "required": true,
                "max": 100
            },
            {
                "type": "number",
                "name": "taxRateBps",
                "min": 0,
                "max": 10000,
                "onlyInt": true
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
        "indexes": []
    });
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("businesses"));
});
