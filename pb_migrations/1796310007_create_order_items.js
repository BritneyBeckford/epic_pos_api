/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const ordersCollection = app.findCollectionByNameOrId("orders");
    const productsCollection = app.findCollectionByNameOrId("products");
    // Locked until tenant-aware routes and permission rules are implemented.
    const collection = new Collection({
        "type": "base",
        "name": "order_items",
        "listRule": null,
        "viewRule": null,
        "createRule": null,
        "updateRule": null,
        "deleteRule": null,
        "fields": [
            {
                "type": "relation",
                "name": "order",
                "collectionId": ordersCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "relation",
                "name": "product",
                "collectionId": productsCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "number",
                "name": "lineNumber",
                "min": 1,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "text",
                "name": "productName",
                "required": true,
                "max": 160
            },
            {
                "type": "text",
                "name": "productSku",
                "required": false,
                "max": 80
            },
            {
                "type": "number",
                "name": "quantity",
                "min": 1,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "number",
                "name": "unitPriceMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "number",
                "name": "subtotalMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "number",
                "name": "taxMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "number",
                "name": "totalMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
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
            "CREATE UNIQUE INDEX idx_order_items_order_line ON order_items (\"order\", lineNumber)"
        ]
    });
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("order_items"));
});
