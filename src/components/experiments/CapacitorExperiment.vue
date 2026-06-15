<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";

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

const capacitance = ref(8);
const voltage = ref(6);
const charged = ref(false);
const leaking = ref(false);

const targetCharge = 60;

const charge = computed(() => {
  if (!charged.value) return 0;
  const baseCharge = capacitance.value * voltage.value;
  return leaking.value ? Math.round(baseCharge * 0.6) : baseCharge;
});

const chargePercent = computed(() => Math.min((charge.value / targetCharge) * 100, 100));

const completed = computed(() => {
  return charged.value && charge.value >= targetCharge && voltage.value <= 10 && !leaking.value;
});

const observation = computed(() => {
  if (!charged.value) return "Tụ chưa được nạp.";
  if (leaking.value) return "Tụ đang bị rò điện, điện tích bị giảm.";
  if (voltage.value > 10) return "Hiệu điện thế quá cao, có nguy cơ làm hỏng tụ.";
  if (completed.value) return "Tụ đã đủ điện tích và điện áp vẫn an toàn.";
  return "Tụ chưa tích đủ điện tích để mở khóa.";
});

const feedback = computed(() => {
  if (!charged.value) return "Chọn C và U rồi nhấn Nạp tụ.";
  if (leaking.value) return "Hãy sửa rò điện trước khi nạp lại.";
  if (voltage.value > 10) return "Giảm U xuống không quá 10V.";
  if (completed.value) return "Đúng. Tụ đã đủ điện tích để mở khóa.";
  return "Tăng C hoặc U, nhưng giữ U không vượt quá 10V.";
});

function chargeCapacitor() {
  charged.value = true;
}

function dischargeCapacitor() {
  charged.value = false;
}

function toggleLeak() {
  leaking.value = !leaking.value;
}

function publishState() {
  emit("update-state", {
    completed: completed.value,
    observation: observation.value,
    feedback: feedback.value,
    detail: `C = ${capacitance.value}F, U = ${voltage.value}V, Q = ${charge.value}`,
  });
}

watch([capacitance, voltage, charged, leaking], publishState);
onMounted(publishState);
</script>

<template>
  <div class="experiment">
    <h2>Nạp tụ điện mở khóa</h2>

    <div class="visual">
      <div class="capacitor" :class="{ leaking }">
        <div class="plate"></div>

        <div class="charge-box">
          <div
            class="charge-fill"
            :style="{ height: `${chargePercent}%` }"
          ></div>
        </div>

        <div class="plate"></div>
      </div>

      <div class="lock" :class="{ unlocked: completed }">
        <strong>{{ completed ? "Đã mở khóa" : "Đang khóa" }}</strong>
        <span>{{ charge }}/{{ targetCharge }}</span>
      </div>
    </div>

    <div class="controls">
      <label>
        Điện dung C: {{ capacitance }} F
        <input v-model.number="capacitance" type="range" min="1" max="20" />
      </label>

      <label>
        Hiệu điện thế U: {{ voltage }} V
        <input v-model.number="voltage" type="range" min="1" max="12" />
      </label>

      <div class="buttons">
        <button @click="chargeCapacitor">Nạp tụ</button>
        <button class="secondary" @click="dischargeCapacitor">Xả tụ</button>
        <button class="warning" @click="toggleLeak">
          {{ leaking ? "Sửa rò điện" : "Tạo lỗi rò điện" }}
        </button>
      </div>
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

.visual {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: 20px;
}

.capacitor {
  height: 300px;
  border-radius: 24px;
  background: rgba(2, 6, 23, 0.48);
  border: 1px solid rgba(148, 163, 184, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  position: relative;
}

.capacitor.leaking::after {
  content: "Rò điện";
  position: absolute;
  right: 28px;
  top: 28px;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(239, 68, 68, 0.2);
  color: #fecaca;
  font-weight: 900;
}

.plate {
  width: 20px;
  height: 190px;
  border-radius: 999px;
  background: #94a3b8;
}

.charge-box {
  position: relative;
  width: 140px;
  height: 190px;
  border-radius: 18px;
  background: rgba(30, 41, 59, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.32);
  overflow: hidden;
}

.charge-fill {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: linear-gradient(#38bdf8, #2563eb);
  transition: height 0.25s ease;
}

.lock {
  border-radius: 24px;
  display: grid;
  place-items: center;
  text-align: center;
  background: rgba(127, 29, 29, 0.28);
  border: 1px solid rgba(239, 68, 68, 0.45);
  color: #fecaca;
}

.lock.unlocked {
  background: rgba(20, 83, 45, 0.28);
  border-color: rgba(34, 197, 94, 0.65);
  color: #bbf7d0;
}

.lock strong,
.lock span {
  display: block;
}

.lock strong {
  font-size: 24px;
}

.lock span {
  font-weight: 900;
}

.controls {
  display: grid;
  gap: 16px;
}

label {
  display: grid;
  gap: 8px;
  font-weight: 800;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

button {
  cursor: pointer;
  border: 0;
  border-radius: 999px;
  padding: 12px 16px;
  background: #2563eb;
  color: white;
  font-weight: 900;
}

button.secondary {
  background: #475569;
}

button.warning {
  background: #f97316;
}

@media (max-width: 760px) {
  .visual {
    grid-template-columns: 1fr;
  }

  .lock {
    min-height: 130px;
  }
}
</style>