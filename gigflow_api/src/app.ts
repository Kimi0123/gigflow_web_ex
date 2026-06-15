import cors from "cors";
import express from "express";
import routes from "./routes/index";
import {
  errorMiddleware,
  notFoundMiddleware,
} from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3005",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "GigFlow Auth API is running",
    data: {
      docs: "/api/health",
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        me: "GET /api/auth/me",
        refresh: "POST /api/auth/refresh",
        updateProfile: "PATCH /api/auth/me",
      },
    },
  });
});

app.use("/api", routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
