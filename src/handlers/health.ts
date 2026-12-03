export class HealthHandler {
    static index = (e: core.RequestEvent) => {
        return e.string(200, "ok");
    };
}
