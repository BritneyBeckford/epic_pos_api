/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const businessesCollection = app.findCollectionByNameOrId("businesses");
    // Locked until tenant-aware routes and permission rules are implemented.
    const collection = new Collection({
        "type": "base",
        "name": "locations",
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
                "max": 120
            },
            {
                "type": "text",
                "name": "code",
                "required": true,
                "max": 40
            },
            {
                "type": "text",
                "name": "address",
                "required": false,
                "max": 1000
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
            "CREATE UNIQUE INDEX idx_locations_business_code ON locations (business, code)"
        ]
    });
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("locations"));
});
