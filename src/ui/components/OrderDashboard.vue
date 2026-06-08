<template>
  <section>
    <h2>Active Orders</h2>
    <button @click="createSampleOrder">Create Sample Order</button>
    <table>
      <thead>
        <tr>
          <th>Order #</th>
          <th>Status</th>
          <th>Total</th>
          <th>Workflow</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id">
          <td>{{ order.orderNumber }}</td>
          <td>{{ order.status }}</td>
          <td>{{ order.total.value }}</td>
          <td>{{ order.workflowStep }}</td>
          <td>
            <button @click="advanceWorkflow(order.id)" :disabled="order.status !== 'ACTIVE'">Advance</button>
            <button @click="cancel(order.id)" :disabled="order.status === 'CANCELLED'">Cancel</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useOrderStore } from '../store/orderStore';
import { WorkflowStep } from '../../domain/enums/WorkflowStep';

const orderStore = useOrderStore();
const orders = computed(() => orderStore.orders);

onMounted(() => {
  orderStore.loadOrders();
});

function createSampleOrder() {
  orderStore.createOrder({
    orderNumber: `ORD-${Date.now()}`,
    customerName: 'Amira',
    price: 1200,
    currency: 'EGP',
    workflowStep: WorkflowStep.CUT,
    items: [
      { description: 'Jacket', quantity: 1, unitPrice: 1200 }
    ]
  });
}

function advanceWorkflow(orderId: string) {
  orderStore.advanceWorkflow(orderId);
}

function cancel(orderId: string) {
  orderStore.cancelOrder(orderId);
}
</script>

<style scoped>
button {
  margin-right: 0.5rem;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}
th,
td {
  padding: 0.75rem;
  border: 1px solid #ddd;
  text-align: left;
}
</style>
