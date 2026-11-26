import { Router } from "express";
import { createEvent, getEventById, listEvents } from "../services/events.service";
import { handleDelete, handleUpdate, invalidId, notFound } from "../utils/events.handlers";
import { parseIds, validateEvent } from "../utils/events.validation";

const router = Router();

router.get("/", (req, res) => {
  const ids = req.query.id === undefined ? [] : parseIds(req.query.id);
  if (!ids) return res.status(400).json(invalidId);
  res.json(listEvents(ids));
});

router.get("/:id", (req, res) => {
  const ids = parseIds(req.params.id);
  if (!ids) return res.status(400).json(invalidId);

  const event = getEventById(ids[0]);
  if (!event) return res.status(404).json(notFound);
  res.json(event);
});

router.post("/", (req, res) => {
  const input = validateEvent(req.body);
  if (typeof input === "string") return res.status(400).json({ message: input });

  const event = createEvent(input);
  res.location(`${req.baseUrl}/${event.id}`).status(201).json(event);
});

router.put("/:id", handleUpdate);

router.delete("/:id", handleDelete);

export default router;
