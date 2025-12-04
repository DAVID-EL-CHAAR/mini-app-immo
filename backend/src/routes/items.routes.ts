import express from "express";
import { ItemsService } from "../services/items.service";
import { ItemSchema } from "../schemas/items.schema";

const router = express.Router();

// GET /items (tous les items)
router.get("/", (req, res) => {
  const items = ItemsService.findAll();
  res.json(items);
});

// GET /items/:id (un seul item)
router.get("/:id", (req, res) => {
  const item = ItemsService.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  res.json(item);
});

// POST /items (créer un item)
router.post("/", (req, res) => {
  const parsed = ItemSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  const newItem = ItemsService.create(parsed.data);

  res.status(201).json(newItem);
});

// PUT /items/:id (modifier un item)
router.put("/:id", (req, res) => {
  const parsed = ItemSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  const updated = ItemsService.update(req.params.id, parsed.data);
  if (!updated) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.json(updated);
});

// DELETE /items/:id (supprimer un item)
router.delete("/:id", (req, res) => {
  const deleted = ItemsService.delete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.status(204).send();
});

export default router;
