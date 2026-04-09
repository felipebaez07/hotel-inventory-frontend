<template>
  <div class="item-table">
    <p v-if="loading">Cargando...</p>
    <p v-else-if="items.length === 0">No hay ítems en el inventario.</p>
    <table v-else>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>SKU</th>
          <th>Categoría</th>
          <th>Cantidad</th>
          <th>Precio unit.</th>
          <th>Ubicación</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.name }}</td>
          <td><code>{{ item.sku }}</code></td>
          <td>{{ item.category }}</td>
          <td>{{ item.quantity }}</td>
          <td>${{ item.unitPrice.toFixed(2) }}</td>
          <td>{{ item.location || "—" }}</td>
          <td>
            <button @click="$emit('delete', item.id)" class="btn-delete">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({ items: Array, loading: Boolean });
defineEmits(["delete"]);
</script>

<style scoped>
.item-table { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: .9rem; }
th { background: #2c3e50; color: #fff; padding: .6rem 1rem; text-align: left; }
td { padding: .55rem 1rem; border-bottom: 1px solid #eee; }
tr:hover td { background: #f9f9f9; }
code { background: #eef; padding: .1rem .4rem; border-radius: 4px; font-size: .85rem; }
.btn-delete { background: #e74c3c; color: #fff; border: none; padding: .3rem .8rem; border-radius: 5px; cursor: pointer; font-size: .85rem; }
.btn-delete:hover { background: #c0392b; }
</style>