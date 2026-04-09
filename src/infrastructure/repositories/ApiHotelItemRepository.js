import HotelItemRepository from "../../domain/repositories/HotelItemRepository.js";

const BASE_URL = "https://hotel-reservation-backend-wbld.onrender.com/api";

export default class ApiHotelItemRepository extends HotelItemRepository {
  async save(item) {
    const res = await fetch(`${BASE_URL}/items`, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(item),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Error creating item");
    }
    return await res.json();
  }

  async findAll() {
    const res = await fetch(`${BASE_URL}/items`);
    if (!res.ok) throw new Error("Error fetching items");
    return await res.json();
  }

  async findBySku(sku) {
    const res = await fetch(`${BASE_URL}/items/${sku}`);
    if (!res.ok) throw new Error(`Item with SKU "${sku}" not found`);
    return await res.json();
  }

  async delete(id) {
    const res = await fetch(`${BASE_URL}/items/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Error deleting item "${id}"`);
  }
}