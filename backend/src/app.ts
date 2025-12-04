import express from "express";
import cors from "cors";
import itemsRoutes from "./routes/items.routes";

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/items", itemsRoutes);

app.listen(3000, () => {
  console.log("Backend running at http://localhost:3000");
});




























/*import express from "express";
import cors from "cors";
import itemsRoutes from "./routes/items.routes";

const app = express();

// Autoriser le frontend (Vite)
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/items", itemsRoutes);

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
*/