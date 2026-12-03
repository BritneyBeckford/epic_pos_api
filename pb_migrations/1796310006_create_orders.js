/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const business_membershipsCollection = app.findCollectionByNameOrId("business_memberships");
    const businessesCollection = app.findCollectionByNameOrId("businesses");
    const locationsCollection = app.findCollectionByNameOrId("locations");
    // Locked until tenant-aware routes and permission rules are implemented.
    // Refund linkage, snapshot arithmetic, immutability and cross-business relations need backend validation.
    const collection = new Collection({
        "type": "base",
        "name": "orders",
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
                "name": "location",
                "collectionId": locationsCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "relation",
                "name": "cashier",
                "collectionId": business_membershipsCollection.id,
                "required": true,
                "maxSelect": 1,
                "cascadeDelete": false
            },
            {
                "type": "text",
                "name": "clientOrderId",
                "required": true,
                "max": 100
            },
            {
                "type": "select",
                "name": "status",
                "values": [
                    "completed",
                    "refunded"
                ],
                "maxSelect": 1,
                "required": true
            },
            {
                "type": "date",
                "name": "occurredAt",
                "required": true
            },
            {
                "type": "autodate",
                "name": "receivedAt",
                "onCreate": true,
                "onUpdate": false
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
                "type": "number",
                "name": "taxRateBps",
                "min": 0,
                "max": 10000,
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
                "type": "select",
                "name": "paymentMethod",
                "values": [
                    "cash",
                    "card"
                ],
                "maxSelect": 1,
                "required": true
            },
            {
                "type": "number",
                "name": "cashTenderedMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "number",
                "name": "changeMinor",
                "min": 0,
                "max": 9007199254740991,
                "onlyInt": true
            },
            {
                "type": "select",
                "name": "source",
                "values": [
                    "online",
                    "offline"
                ],
                "maxSelect": 1,
                "required": true
            },
            {
                "type": "text",
                "name": "refundReason",
                "required": false,
                "max": 1000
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
            "CREATE UNIQUE INDEX idx_orders_business_client_id ON orders (business, clientOrderId)",
            "CREATE INDEX idx_orders_business_occurred ON orders (business, occurredAt)",
            "CREATE INDEX idx_orders_location_occurred ON orders (location, occurredAt)"
        ]
    });
    app.save(collection);
    // PocketBase requires a persisted target before adding a self relation.
    collection.fields.add(new RelationField({
        name: "originalOrder", collectionId: collection.id,
        required: false, maxSelect: 1, cascadeDelete: false,
    }));
    collection.indexes.push("CREATE UNIQUE INDEX idx_orders_original_refund ON orders (originalOrder) WHERE status = 'refunded' AND originalOrder != ''");
    app.save(collection);
}, (app) => {
    app.delete(app.findCollectionByNameOrId("orders"));
});
