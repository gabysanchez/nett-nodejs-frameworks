import type { Request, Response } from "express";
import { deleteEvent, updateEvent } from "../services/events.service";
import { parseId, parseIds, validateEvent } from "./events.validation";

export const notFound = { message: "Event not found" };
export const invalidId = { message: "Event IDs must be positive integers" };

export function handleUpdate(req: Request<{ id: string }>, res: Response) {
  const ids = parseIds(req.params.id);
  if (!ids) return res.status(400).json(invalidId);

  const input = validateEvent(req.body);
  if (typeof input === "string") return res.status(400).json({ message: input });

  const result = updateEvent(ids[0], input);
  if (result.status === "notFound") return res.status(404).json(notFound);
  if (result.status === "capacityConflict") {
    return res.status(409).json({ message: "Capacity cannot be lower than reserved seats" });
  }
  res.json(result.event);
}

export function handleDelete(req: Request<{ id: string }>, res: Response) {
  const id = parseId(req.params.id);
  if (id === undefined) return res.status(400).json(invalidId);
  if (!deleteEvent(id)) return res.status(404).json(notFound);
  res.sendStatus(204);
}
