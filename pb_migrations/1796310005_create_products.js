/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const businessesCollection = app.findCollectionByNameOrId("businesses");
    // Locked until tenant-aware routes and permission rules are implemented.
    const collection = new Collection({
        "type": "base",
        "name": "products",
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
                "max": 160
            },
            {
                "type": "text",
                "name": "description",
                "required": false,
                "max": 4000
            },
            {
                "type": "text",
                "name": "sku",
                "required": false,
                "max": 80
            },
            {
                "type": "number",
                "name": "priceMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "file",
                "name": "image",
                "maxSelect": 1,
                "maxSize": 5242880,
                "mimeTypes": [
                    "image/jpeg",
                    "image/png",
                    "image/webp"
                ]
            },
            {
                "type": "text",
                "name": "makeup",
                "required": false,
                "max": 4000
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
            "CREATE UNIQUE INDEX idx_products_business_sku ON products (business, sku) WHERE sku != ''"
        ]
    });
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("products"));
});
