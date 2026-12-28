import express, { type Express, type Request, type Response } from "express";
import { uptime } from "node:process";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: true,
    message: "Server is healthy",
    uptime: uptime(),
  });
});
// NOT BY ME
app.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params as { id: string };

  //   console.log(id);

  return res.json({
    message: `${id}`,
    success: true,
    uptime: process.uptime(),
  });
});

export default app;
