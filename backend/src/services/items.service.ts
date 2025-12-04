import items from "../data/items.data";
import { Item } from "../models/item.model";
import { ItemCreateDTO } from "../schemas/items.schema";
import { randomUUID } from "crypto";

export const ItemsService = {
  findAll(): Item[] {
    return items;
  },

  findById(id: string): Item | undefined {
    return items.find((item) => item.id === id);
  },

  create(data: ItemCreateDTO): Item {
    const newItem: Item = {
      id: randomUUID(),
      ...data,
    };

    items.push(newItem);
    return newItem;
  },

  update(id: string, data: ItemCreateDTO): Item | undefined {
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return undefined;

    const updated: Item = { id, ...data };
    items[index] = updated;

    return updated;
  },

  delete(id: string): boolean {
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return false;

    items.splice(index, 1);
    return true;
  },
};
