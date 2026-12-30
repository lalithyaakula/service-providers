import express from "express";
import cors from "cors";
import { providers, categories } from "./data/providers.js";

const PORT = 4000;
const app = express();

// Only the Next.js page may call this API from a browser.
app.use(cors({ origin: "http://localhost:3000" }));

// GET /api/providers?q=<name or city>&category=<category>
app.get("/api/providers", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const category = String(req.query.category || "");

  const data = providers.filter(
    (p) =>
      (!category || p.category === category) &&
      (!q || [p.name, p.city, p.category].some((field) => field.toLowerCase().includes(q)))
  );

  res.json({ count: data.length, data });
});

app.get("/api/categories", (req, res) => res.json(categories));

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
