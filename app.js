import { Hono } from "@hono/hono";
import { cors } from "@hono/hono/cors";
import * as feedbackRepository from "./repositories/feedbackRepository.js";

const app = new Hono();
app.use("/*", cors());

app.get("/", (c) => {
  return c.json({ message: "Hello, World!" });
});

// GET /feedbacks/:value
app.get("/feedbacks/:value", async (c) => {
  const value = c.req.param("value");
  const count = await feedbackRepository.getFeedbackCount(value);
  return c.json({ count });
});

// POST /feedbacks/:value
app.post("/feedbacks/:value", async (c) => {
  const value = c.req.param("value");
  const count = await feedbackRepository.incrementFeedback(value);

  return c.json({ count });
});

export default app;
