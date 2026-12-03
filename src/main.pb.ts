const { HealthHandler }: typeof import("./handlers/health") = require(`${__hooks}/handlers/health.js`);

routerAdd("GET", "/health", HealthHandler.index);
