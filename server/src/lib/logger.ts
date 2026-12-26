import log4js from "log4js";

// log4js is silent until a level is configured.
log4js.configure({
    appenders: { console: { type: "stdout" } },
    categories: {
        default: {
            appenders: ["console"],
            level: process.env.LOG_LEVEL ?? "info",
        },
    },
});

export const logger = log4js.getLogger("server");
