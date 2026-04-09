<template>
  <div class="home">
    <header class="header">
      <h1>🏨 Hotel Inventory</h1>
      <p>Sistema de gestión de inventario para hotel</p>
    </header>

    <p v-if="error" class="error">⚠️ {{ error }}</p>

    <ItemForm @submit="create" />

    <div class="table-section">
      <h2>Inventario actual</h2>
      <ItemTable :items="items" :loading="loading" @delete="remove" />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import ItemForm  from "../components/ItemForm.vue";
import ItemTable from "../components/ItemTable.vue";
import { useHotelItems } from "../infrastructure/composables/useHotelItems.js";

const { items, error, loading, fetchAll, create, remove } = useHotelItems();

onMounted(fetchAll);
</script>

<style scoped>
.home { max-width: 1100px; margin: 0 auto; padding: 2rem 1rem; font-family: sans-serif; }
.header { text-align: center; margin-bottom: 2rem; }
.header h1 { font-size: 2rem; color: #2c3e50; margin: 0; }
.header p  { color: #7f8c8d; margin-top: .4rem; }
.error { background: #fdecea; color: #c0392b; padding: .75rem 1rem; border-radius: 6px; margin-bottom: 1rem; }
.table-section { margin-top: 2rem; }
.table-section h2 { font-size: 1.1rem; color: #2c3e50; margin-bottom: 1rem; }
</style>