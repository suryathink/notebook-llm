import express from "express";
import cors from "cors";
import "dotenv/config";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import { logger } from "./lib/logger.js";
import { registerRoutes } from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.middleware.js";
import { serve } from "inngest/express";
import { inngest } from "./inngest/client.js";
import { functions } from "./inngest/index.js";


const app = express()
const PORT = process.env.PORT;
const clientUrl = process.env.CLIENT_URL


app.use(
    cors({
        origin: clientUrl,
        credentials: true,
    }),
);


app.all('/api/auth/{*any}', toNodeHandler(auth)); // comes from better-auth 

app.use(express.json());

app.get("/health",(_req,res)=>{
    res.json({status:"ok"})
});

// Set up the "/api/inngest" (recommended) routes with the serve handler
app.use("/api/inngest", serve({ client: inngest, functions}));

registerRoutes(app);
app.use(errorHandler);

app.listen(PORT,()=>{
    logger.info(`Server is running on port ${PORT}`);
});