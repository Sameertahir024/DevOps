import express from "express";
import { connectDB, disConnectDB } from "./db/db.js";
const app = express();
import V1Routes from "./routes/index.js";
import confi from "./config/index.js";
import helmet from "helmet";
import cors from "cors";

app.use(express.json());
app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        confi.NODE_ENV === "development" ||
        !origin ||
        confi.WHITELIST_ORIGINS.includes(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} is not allowed by CORS`));
      }
    },
    credentials: true,
  })
);

(async () => {
  try {
    await connectDB();
    app.use("/api/v1", V1Routes);
    app.listen(confi.port, () => {
    console.log(`server is running `);
    });
  } catch (error) {
    console.log(error);
  }
})();

const killServer = async () => {
  try {
    await disConnectDB();
    console.log(' Database disconnected');
    process.exit(0);
  } catch (error) {
    console.error(' Error during shutdown:', error);
    process.exit(1);
  }
};

// Listen for system signals
process.on('SIGTERM', killServer); 
process.on('SIGINT', killServer);  