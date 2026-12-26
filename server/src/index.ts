import express from "express";
import cors from "cors";
import "dotenv/config";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import { logger } from "./lib/logger.js";
import { registerRoutes } from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.middleware.js";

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

registerRoutes(app);
app.use(errorHandler);

app.listen(PORT,()=>{
    logger.info(`Server is running on port ${PORT}`);
});