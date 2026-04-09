<template>
  <form @submit.prevent="handleSubmit" class="item-form">
    <h2>Agregar ítem al inventario</h2>

    <div class="form-grid">
      <input v-model="form.name"      placeholder="Nombre"     required />
      <input v-model="form.sku"       placeholder="SKU"        required />
      <select v-model="form.category" required>
        <option value="" disabled>Categoría</option>
        <option>Habitaciones</option>
        <option>Cocina</option>
        <option>Recepción</option>
        <option>Mantenimiento</option>
        <option>Limpieza</option>
        <option>Spa</option>
      </select>
      <input v-model.number="form.quantity"  type="number" placeholder="Cantidad"     min="0" required />
      <input v-model.number="form.unitPrice" type="number" placeholder="Precio unit." min="0" step="0.01" required />
      <input v-model="form.location" placeholder="Ubicación (ej: Almacén A)" />
    </div>

    <button type="submit">Agregar</button>
  </form>
</template>

<script setup>
import { reactive } from "vue";

const emit = defineEmits(["submit"]);

const form = reactive({
  name: "", sku: "", category: "", quantity: 0, unitPrice: 0, location: "",
});

function handleSubmit() {
  emit("submit", { ...form });
  Object.assign(form, { name: "", sku: "", category: "", quantity: 0, unitPrice: 0, location: "" });
}
</script>

<style scoped>
.item-form { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.1); }
.item-form h2 { margin-bottom: 1rem; font-size: 1.1rem; color: #2c3e50; }
.form-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: .75rem; margin-bottom: 1rem; }
input, select { padding: .5rem .75rem; border: 1px solid #ddd; border-radius: 6px; font-size: .9rem; width: 100%; box-sizing: border-box; }
button { background: #2c3e50; color: #fff; border: none; padding: .6rem 1.4rem; border-radius: 6px; cursor: pointer; font-size: .95rem; }
button:hover { background: #3d5166; }
</style>