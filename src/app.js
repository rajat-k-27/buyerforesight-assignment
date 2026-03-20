import express from "express";
import usersRouter from "./routes/users.routes.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());

app.use("/users", usersRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
