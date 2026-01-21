import express from "express";
import exposeMetrics from "./Metrics/http.metrics.js";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import UserRouter from "./src/Routes/UserRoute.js";
import MetricsRoutes from "./src/Routes/MetricsRoute.js";
import { DbMetrics, activeDbNumber } from "./Metrics/db.metrics.js";
import { httpReqTotal } from "./Metrics/index.js"

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost",
  credentials: true
}));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const ignoreRoutes = ["/metrics", "/health"];

app.use((req, res, next) => {
  if (ignoreRoutes.includes(req.path)) return next();

  if (req.path.startsWith("/test")) {
    const labels = {
      operation: "generic",
      route: "/test",
    };
    let end = DbMetrics.startTimer(labels);
    res.on("finish", () => {
      httpReqTotal.inc({
        route: req.route?.path || req.path,
        statusCode: res.statusCode
      })
      end()
    })
  }
  next();
});



app.get("/", (req, res) => {
  console.log("Root route visited");
  res.send("Server is up and running");
});

app.get("/metrics", exposeMetrics)


app.get("/burn", (req, res) => {
  const end = Date.now() + 3000;
  while (Date.now() < end) { }
  res.send("CPU burned");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/users", UserRouter)

app.use("/test", MetricsRoutes)


export default app;

if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 8080;
  app.listen(PORT, () => {
    console.log(`Express server running on port ${PORT}`);
  });
}
