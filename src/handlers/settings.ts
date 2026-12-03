export class SettingsHandler {
    static bootstrap = (e: core.BootstrapEvent) => {
        e.next();

        const host = $os.getenv("SMTP_HOST");
        if (!host) return;

        const settings = e.app.settings();
        settings.smtp.enabled = true;
        settings.smtp.host = host;
        settings.smtp.port = Number($os.getenv("SMTP_PORT") || "587");
        settings.smtp.username = $os.getenv("SMTP_USERNAME");
        settings.smtp.password = $os.getenv("SMTP_PASSWORD");
        settings.smtp.authMethod = $os.getenv("SMTP_AUTH_METHOD") || "PLAIN";

        const tls = $os.getenv("SMTP_TLS") || "true";
        if (tls !== "true" && tls !== "false") {
            throw new Error("SMTP_TLS must be true or false");
        }
        settings.smtp.tls = tls === "true";

        settings.meta.senderName = $os.getenv("SMTP_FROM_NAME") || "EpicPOS";
        settings.meta.senderAddress = $os.getenv("SMTP_FROM");

        e.app.save(settings);
    };
}
