const { HealthHandler }: typeof import("./handlers/health") = require(`${__hooks}/handlers/health.js`);
const { SettingsHandler }: typeof import("./handlers/settings") = require(`${__hooks}/handlers/settings.js`);
const { EmailTemplatesHandler }: typeof import("./handlers/email-templates") = require(`${__hooks}/handlers/email-templates.js`);

onBootstrap(SettingsHandler.bootstrap);
onBootstrap(EmailTemplatesHandler.bootstrap);
routerAdd("GET", "/health", HealthHandler.index);
