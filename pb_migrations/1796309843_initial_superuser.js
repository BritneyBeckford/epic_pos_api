/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    const superusers = app.findCollectionByNameOrId("_superusers");
    const users = [
        {
            "email": "tyronAdmin@epic.com",
            "password": "!realBum12345!@"
        },
        {
            "email": "joshAdmin@epic.com",
            "password": "!joshGreat12!@"
        },
        {
            "email": "britAdmin@epic.com",
            "password": "!britBit123!@"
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
        // A full rollback may remove the final superuser, which app.delete()
        // prevents. Delete only these seeded emails within the migration's
        // transaction; accounts already removed are harmless.
        app.db().newQuery("DELETE FROM _superusers WHERE email = {:email}")
            .bind({ email })
            .execute();
    }
});
