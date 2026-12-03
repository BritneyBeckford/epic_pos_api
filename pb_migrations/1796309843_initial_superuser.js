/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    const superusers = app.findCollectionByNameOrId("_superusers");
    const users = [
        {
            "email": "tyronAdmin@epic.com",
            "password": "realBum"
        },
        {
            "email": "joshAdmin@epic.com",
            "password": "josh1234"
        },
        {
            "email": "britAdmin@epic.com",
            "password": "brit1234"
        }
    ];

    for (const user of users) {
        const record = new Record(superusers);
        record.set("email", user.email);
        record.set("password", user.password);
        app.save(record);
    }
}, (app) => {
    const emails = [
        "tyronAdmin@epic.com",
        "joshAdmin@epic.com",
        "britAdmin@epic.com"
    ];

    for (const email of emails) {
        const records = app.findRecordsByFilter(
            "_superusers", "email = {:email}", "", 1, 0, { email },
        );
        for (const record of records) {
            app.delete(record);
        }
    }
});
