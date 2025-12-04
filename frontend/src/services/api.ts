import type { Item } from "../types/item";

const BASE_URL = "http://localhost:3000/items";

export async function fetchItems(): Promise<Item[]> {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function fetchItem(id: string): Promise<Item> {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
}

export async function createItem(data: Omit<Item, "id">) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateItem(id: string, data: Omit<Item, "id">) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteItem(id: string) {
  return fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
}













/*export async function fetchItems() {
  const res = await fetch("http://localhost:3000/items");
  return res.json();
}
*/