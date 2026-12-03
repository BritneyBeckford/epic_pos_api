const { HealthHandler }: typeof import("./handlers/health") = require(`${__hooks}/handlers/health.js`);
const { SettingsHandler }: typeof import("./handlers/settings") = require(`${__hooks}/handlers/settings.js`);

onBootstrap(SettingsHandler.bootstrap);
routerAdd("GET", "/health", HealthHandler.index);
