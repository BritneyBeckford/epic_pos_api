export class EmailTemplatesHandler {
    static bootstrap = (e: core.BootstrapEvent) => {
        e.next();

        const { resetPasswordTemplate }: typeof import("../templates/reset-password") = require(`${__hooks}/templates/reset-password.js`);
        const users = e.app.findCollectionByNameOrId("users");

        if (users.resetPasswordTemplate.subject === resetPasswordTemplate.subject &&
            users.resetPasswordTemplate.body === resetPasswordTemplate.body) {
            return;
        }

        users.resetPasswordTemplate.subject = resetPasswordTemplate.subject;
        users.resetPasswordTemplate.body = resetPasswordTemplate.body;
        e.app.save(users);
    };
}
