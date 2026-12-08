/// <reference path="../types/pocketbase.d.ts" />

migrate((app) => {
    const collection = app.findCollectionByNameOrId("users");
    // Guests must be able to create an account before authenticating.
    collection.createRule = "";
    collection.otp.enabled = true;
    collection.otp.length = 6;
    app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("users");
    collection.createRule = '@request.auth.id != ""';
    collection.otp.enabled = false;
    collection.otp.length = 8;
    app.save(collection);
});
