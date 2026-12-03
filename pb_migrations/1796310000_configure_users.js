/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const collection = app.findCollectionByNameOrId("users");
    const name = collection.fields.getByName("name");
    name.required = true;
    name.max = 120;
    // Account onboarding and permission workflows will explicitly unlock writes.
    collection.createRule = null;
    collection.updateRule = null;
    collection.deleteRule = null;
    app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("users");
    const name = collection.fields.getByName("name");
    name.required = false;
    name.max = 255;
    collection.createRule = "";
    collection.updateRule = "id = @request.auth.id";
    collection.deleteRule = "id = @request.auth.id";
    app.save(collection);
});
