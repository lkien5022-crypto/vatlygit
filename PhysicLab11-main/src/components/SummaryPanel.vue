<script setup lang="ts">
import type { Mission } from "../types/mission";

defineProps<{
  mission: Mission;
  wrongActions: number;
  completedTime: number;
}>();
</script>

<template>
  <section class="summary">
    <h2>Tổng kết nhiệm vụ</h2>

    <p><strong>Bạn đã sửa thành công thí nghiệm.</strong></p>

    <p>
      <strong>Lỗi ban đầu:</strong>
      {{ mission.initialProblem }}
    </p>

    <p>
      <strong>Cách sửa:</strong>
      {{ mission.correctFix }}
    </p>

    <p>
      <strong>Kiến thức:</strong>
      {{ mission.knowledge }}
    </p>

    <p>
      <strong>Số lần kiểm tra sai:</strong>
      {{ wrongActions }}
    </p>

    <p>
      <strong>Thời gian hoàn thành:</strong>
      {{ completedTime }} giây
    </p>
  </section>
</template>

<style scoped>
.summary {
  padding: 24px;
  border-radius: 16px;
  background: #ecfdf5;
  border: 1px solid #86efac;
  color:black;
  
}

h2 {
  margin-top: 0;
}
</style>