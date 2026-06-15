<script setup lang="ts">
defineProps<{
  isSwitchClosed: boolean;
}>();
</script>

<template>
  <section class="log">
    <h2>Nhật ký quan sát</h2>

    <ul>
      <li v-if="!isSwitchClosed">Bóng đèn chưa sáng.</li>
      <li v-if="!isSwitchClosed">Mạch có vẻ chưa kín.</li>

      <li v-if="isSwitchClosed">Bóng đèn đã sáng.</li>
      <li v-if="isSwitchClosed">Mạch điện đã kín.</li>
    </ul>
  </section>
</template>

<style scoped>
.log {
  padding: 20px;
  border-radius: 16px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
}

h2 {
  margin-top: 0;
}

li {
  margin-bottom: 8px;
}
</style>