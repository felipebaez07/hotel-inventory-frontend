import { ref } from "vue";
import {
  createHotelItem,
  getAllHotelItems,
  getHotelItemBySku,
  deleteHotelItem,
} from "../config/container.js";

export function useHotelItems() {
  const items   = ref([]);
  const error   = ref(null);
  const loading = ref(false);

  async function fetchAll() {
    loading.value = true;
    error.value   = null;
    try {
      items.value = await getAllHotelItems.execute();
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function create(data) {
    error.value = null;
    try {
      await createHotelItem.execute(data);
      await fetchAll();
    } catch (err) {
      error.value = err.message;
    }
  }

  async function remove(id) {
    error.value = null;
    try {
      await deleteHotelItem.execute(id);
      await fetchAll();
    } catch (err) {
      error.value = err.message;
    }
  }

  async function findBySku(sku) {
    error.value = null;
    try {
      return await getHotelItemBySku.execute(sku);
    } catch (err) {
      error.value = err.message;
      return null;
    }
  }

  return { items, error, loading, fetchAll, create, remove, findBySku };
}   