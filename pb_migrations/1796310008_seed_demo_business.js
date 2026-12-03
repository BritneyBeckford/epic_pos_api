/// <reference path="../types/pocketbase.d.ts" />

// Opt in BEFORE this migration is first applied:
// EPICPOS_SEED_DEMO=true EPICPOS_SEED_PASSWORD=<at-least-12-characters>
// Optional: EPICPOS_SEED_OWNER_EMAIL (default owner@demo.epicpos.test).
// Employees: cashier1@demo.epicpos.test through cashier4@demo.epicpos.test.
// The owner and all four employees use EPICPOS_SEED_PASSWORD.
// A disabled seed is still recorded as applied by PocketBase. To enable it later,
// roll back this migration, set the variables, and apply it again.
// Down does not depend on the current environment variables.
migrate((app) => {
    if ($os.getenv("EPICPOS_SEED_DEMO").trim().toLowerCase() !== "true") {
        return;
    }

    const password = $os.getenv("EPICPOS_SEED_PASSWORD");
    if (password.length < 12) {
        throw new Error("EPICPOS_SEED_PASSWORD must contain at least 12 characters when EPICPOS_SEED_DEMO=true.");
    }
    const ownerEmail = $os.getenv("EPICPOS_SEED_OWNER_EMAIL").trim() || "owner@demo.epicpos.test";

    // Reserved deterministic IDs let rollback remove only this seed's records.
    // Conflicts deliberately fail instead of reusing unrelated existing records.
    function insert(collectionName, id, data) {
        const record = new Record(app.findCollectionByNameOrId(collectionName));
        record.set("id", id);
        for (const key of Object.keys(data)) {
            record.set(key, data[key]);
        }
        app.save(record);
        return record;
    }

    const owner = insert("users", "demoowner000001", {
        name: "Demo Restaurant Owner", email: ownerEmail, password, verified: true,
    });
    const business = insert("businesses", "demobusiness001", {
        name: "EpicPOS Demo Restaurant", businessType: "restaurant", owner: owner.id,
        contactEmail: ownerEmail, currency: "JMD", timezone: "America/Jamaica",
        taxRateBps: 1500, active: true,
    });
    const location = insert("locations", "demolocation001", {
        business: business.id, name: "Main Restaurant", code: "MAIN",
        address: "Kingston, Jamaica", active: true,
    });
    insert("business_memberships", "demomember00000", {
        business: business.id, user: owner.id, location: location.id, active: true,
    });

    for (let index = 1; index <= 4; index++) {
        const user = insert("users", "democashier000" + index, {
            name: "Demo Cashier " + index,
            email: "cashier" + index + "@demo.epicpos.test", password, verified: true,
        });
        insert("business_memberships", "demomember0000" + index, {
            business: business.id, user: user.id, location: location.id, active: true,
        });
    }

    // Prices are demo values in JMD minor units, before tax.
    // Makeup is descriptive and does not deduct inventory.
    const products = [
        ["Jerk Chicken Meal", 125000, "Chicken, jerk seasoning, rice and peas, vegetables"],
        ["Fried Chicken Meal", 115000, "Chicken, flour, seasoning, rice and peas, vegetables"],
        ["Brown Stew Chicken Meal", 120000, "Chicken, browning, peppers, rice and peas"],
        ["Curry Chicken Meal", 120000, "Chicken, curry powder, potatoes, white rice"],
        ["BBQ Chicken Meal", 130000, "Chicken, barbecue sauce, rice and peas, vegetables"],
        ["Oxtail Meal", 220000, "Oxtail, butter beans, rice and peas, vegetables"],
        ["Curry Goat Meal", 180000, "Goat meat, curry powder, potatoes, white rice"],
        ["Stew Beef Meal", 160000, "Beef, carrots, potatoes, white rice"],
        ["Escovitch Fish Meal", 200000, "Fish, vinegar, peppers, onions, bammy"],
        ["Brown Stew Fish Meal", 200000, "Fish, tomatoes, peppers, rice and peas"],
        ["Ackee and Saltfish", 140000, "Ackee, saltfish, onions, peppers, boiled provisions"],
        ["Callaloo and Saltfish", 100000, "Callaloo, saltfish, onions, boiled provisions"],
        ["Vegetable Stew Meal", 95000, "Seasonal vegetables, beans, coconut milk, white rice"],
        ["Rice and Peas", 40000, "Rice, kidney beans, coconut milk, thyme"],
        ["White Rice", 30000, "Rice, salt, water"],
        ["Festival", 25000, "Flour, cornmeal, sugar, baking powder"],
        ["Fried Plantain", 30000, "Ripe plantain, cooking oil"],
        ["Macaroni and Cheese", 50000, "Macaroni, cheese, milk, butter"],
        ["Chicken Soup", 65000, "Chicken, pumpkin, carrots, dumplings, yam"],
        ["Red Peas Soup", 70000, "Kidney beans, coconut milk, beef, dumplings, provisions"],
    ];
    products.forEach((product, index) => {
        const suffix = String(index + 1).padStart(3, "0");
        insert("products", "demoproduct0" + suffix, {
            business: business.id, name: product[0], priceMinor: product[1],
            sku: "DEMO-" + suffix, makeup: product[2], active: true,
        });
    });
}, (app) => {
    // Do not delete data from an unrelated business, including after a skipped up.
    const seeded = app.findRecordsByFilter("businesses", "id = 'demobusiness001'", "", 1, 0);
    if (seeded.length === 0) {
        return;
    }
    if (seeded[0].getString("owner") !== "demoowner000001") {
        throw new Error("Demo business ownership changed; refusing automatic seed rollback.");
    }

    function remove(collection, id) {
        const records = app.findRecordsByFilter(collection, "id = {:id}", "", 1, 0, { id });
        if (records.length > 0) {
            app.delete(records[0]);
        }
    }

    // References from later operational data intentionally block rollback.
    for (let index = 1; index <= 20; index++) {
        remove("products", "demoproduct0" + String(index).padStart(3, "0"));
    }
    for (let index = 0; index <= 4; index++) {
        remove("business_memberships", "demomember0000" + index);
    }
    remove("locations", "demolocation001");
    remove("businesses", "demobusiness001");
    for (let index = 1; index <= 4; index++) {
        remove("users", "democashier000" + index);
    }
    remove("users", "demoowner000001");
});
