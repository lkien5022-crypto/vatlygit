<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";

const emit = defineEmits<{
  "update-state": [
    state: {
      completed: boolean;
      observation: string;
      feedback: string;
      detail: string;
    },
  ];
}>();

const voltage = ref(12);

const resistors = reactive([
  { id: 1, name: "R1", value: 10, active: true },
  { id: 2, name: "R2", value: 15, active: false },
  { id: 3, name: "R3", value: 20, active: false },
  { id: 4, name: "R4", value: 30, active: false },
]);

const totalResistance = computed(() => {
  const total = resistors
    .filter((item) => item.active)
    .reduce((sum, item) => sum + item.value, 0);

  return total || 1;
});

const current = computed(() => voltage.value / totalResistance.value);

const completed = computed(() => current.value <= 0.4);

const activeCount = computed(() => resistors.filter((item) => item.active).length);

const observation = computed(() => {
  if (completed.value) return "Dòng điện đã giảm về vùng an toàn.";
  if (activeCount.value <= 1) return "Mạch chỉ có ít điện trở, tổng trở còn thấp.";
  return "Dòng điện vẫn còn cao, cần tăng tổng trở hoặc giảm hiệu điện thế.";
});

const feedback = computed(() => {
  if (completed.value) return "Đúng. Bạn đã dùng điện trở nối tiếp để giảm dòng điện.";
  return "Hãy bật thêm điện trở nối tiếp hoặc giảm hiệu điện thế.";
});

function toggleResistor(id: number) {
  const resistor = resistors.find((item) => item.id === id);
  if (!resistor) return;

  resistor.active = !resistor.active;
}

function publishState() {
  emit("update-state", {
    completed: completed.value,
    observation: observation.value,
    feedback: feedback.value,
    detail: `Rtđ = ${totalResistance.value}Ω, U = ${voltage.value}V, I = ${current.value.toFixed(2)}A`,
  });
}

watch([voltage, resistors], publishState, { deep: true });
onMounted(publishState);
</script>

<template>
  <div class="experiment">
    <h2>Lắp điện trở nối tiếp</h2>

    <div class="circuit">
      <button
        v-for="resistor in resistors"
        :key="resistor.id"
        class="resistor"
        :class="{ active: resistor.active }"
        @click="toggleResistor(resistor.id)"
      >
        <span>{{ resistor.name }}</span>
        <strong>{{ resistor.value }}Ω</strong>
        <small>{{ resistor.active ? "Đang mắc" : "Đã ngắt" }}</small>
      </button>
    </div>

    <label>
      Hiệu điện thế U: {{ voltage }} V
      <input v-model.number="voltage" type="range" min="3" max="24" />
    </label>

    <div class="dashboard">
      <div>
        <span>Tổng trở</span>
        <strong>{{ totalResistance }}Ω</strong>
      </div>

      <div>
        <span>Dòng điện</span>
        <strong>{{ current.toFixed(2) }}A</strong>
      </div>

      <div>
        <span>Điện trở đang mắc</span>
        <strong>{{ activeCount }}/{{ resistors.length }}</strong>
      </div>
    </div>

    <div class="danger-bar">
      <div
        class="danger-fill"
        :style="{ width: `${Math.min(current * 140, 100)}%` }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.experiment {
  display: grid;
  gap: 24px;
}

h2 {
  margin: 0;
}

.circuit {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  padding: 22px;
  border-radius: 24px;
  background: rgba(2, 6, 23, 0.48);
  border: 1px solid rgba(148, 163, 184, 0.28);
}

.resistor {
  min-height: 150px;
  cursor: pointer;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 18px;
  padding: 18px;
  background: rgba(30, 41, 59, 0.9);
  color: #cbd5e1;
  transition: 0.2s;
}

.resistor.active {
  border-color: rgba(56, 189, 248, 0.9);
  background: rgba(14, 165, 233, 0.18);
  box-shadow: 0 0 32px rgba(14, 165, 233, 0.2);
}

.resistor span,
.resistor strong,
.resistor small {
  display: block;
}

.resistor span {
  font-size: 22px;
  font-weight: 900;
}

.resistor strong {
  margin-top: 10px;
  color: #facc15;
}

.resistor small {
  margin-top: 8px;
  color: #94a3b8;
  font-weight: 800;
}

label {
  display: grid;
  gap: 8px;
  font-weight: 800;
}

.dashboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.dashboard div {
  padding: 18px;
  border-radius: 18px;
  background: rgba(30, 41, 59, 0.92);
}

.dashboard span {
  display: block;
  color: #94a3b8;
  margin-bottom: 8px;
  font-weight: 800;
}

.dashboard strong {
  color: #38bdf8;
  font-size: 26px;
}

.danger-bar {
  height: 18px;
  border-radius: 999px;
  background: #0f172a;
  overflow: hidden;
}

.danger-fill {
  height: 100%;
  background: linear-gradient(90deg, #22c55e, #facc15, #ef4444);
  transition: width 0.2s ease;
}

@media (max-width: 820px) {
  .circuit,
  .dashboard {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .circuit,
  .dashboard {
    grid-template-columns: 1fr;
  }
}
</style>