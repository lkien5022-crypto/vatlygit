<script setup lang="ts">
defineProps<{
  isSwitchClosed: boolean;
}>();
</script>

<template>
  <section class="feedback" :class="{ success: isSwitchClosed }">
    <h2>Phản hồi</h2>

    <p v-if="!isSwitchClosed">
      Mạch vẫn hở, dòng điện chưa thể chạy qua bóng đèn.
    </p>

    <p v-else>
      Đúng. Mạch đã kín, bóng đèn sáng.
    </p>
  </section>
</template>

<style scoped>
.feedback {
  padding: 20px;
  border-radius: 16px;
  background: #fef2f2;
  border: 1px solid #fecaca;
}

.feedback.success {
  background: #f0fdf4;
  border-color: #bbf7d0;
}

h2 {
  margin-top: 0;
}
</style>