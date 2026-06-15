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

const initialVelocity = ref(4);
const acceleration = ref(3);
const time = ref(5);
const robotPosition = ref(0);
const hasRun = ref(false);

const targetDistance = 70;

const distance = computed(() => {
  return initialVelocity.value * time.value + 0.5 * acceleration.value * time.value * time.value;
});

const finalVelocity = computed(() => initialVelocity.value + acceleration.value * time.value);

const error = computed(() => Math.abs(distance.value - targetDistance));

const completed = computed(() => hasRun.value && error.value <= 5);

const observation = computed(() => {
  if (!hasRun.value) return "Robot chưa chạy thử.";
  if (completed.value) return "Robot đã đến gần đúng vị trí công tắc.";
  if (distance.value < targetDistance) return "Robot dừng trước công tắc.";
  return "Robot chạy vượt quá công tắc.";
});

const feedback = computed(() => {
  if (!hasRun.value) return "Điều chỉnh thông số rồi nhấn Chạy thử.";
  if (completed.value) return "Đúng. Quãng đường robot đi được nằm trong sai số cho phép.";
  if (distance.value < targetDistance) return "Tăng v0, a hoặc t để robot đi xa hơn.";
  return "Giảm v0, a hoặc t để robot không vượt mục tiêu.";
});

function runRobot() {
  hasRun.value = true;
  robotPosition.value = 0;

  setTimeout(() => {
    robotPosition.value = Math.min(distance.value, 100);
    publishState();
  }, 80);
}

function publishState() {
  emit("update-state", {
    completed: completed.value,
    observation: observation.value,
    feedback: feedback.value,
    detail: `s = ${distance.value.toFixed(1)}m, v = ${finalVelocity.value.toFixed(1)}m/s, sai số = ${error.value.toFixed(1)}m`,
  });
}

watch([initialVelocity, acceleration, time], () => {
  hasRun.value = false;
  robotPosition.value = 0;
  publishState();
});

onMounted(publishState);
</script>

<template>
  <div class="experiment">
    <h2>Điều khiển robot đến công tắc</h2>

    <div class="track">
      <div class="target" :style="{ left: `${targetDistance}%` }">
        Công tắc
      </div>

      <div class="robot" :style="{ left: `${robotPosition}%` }">
        🤖
      </div>
    </div>

    <div class="controls">
      <label>
        Vận tốc ban đầu v0: {{ initialVelocity }} m/s
        <input v-model.number="initialVelocity" type="range" min="0" max="10" />
      </label>

      <label>
        Gia tốc a: {{ acceleration }} m/s²
        <input v-model.number="acceleration" type="range" min="0" max="8" />
      </label>

      <label>
        Thời gian t: {{ time }} s
        <input v-model.number="time" type="range" min="1" max="10" />
      </label>
    </div>

    <button class="run" @click="runRobot">
      Chạy thử
    </button>

    <div class="dashboard">
      <div>
        <span>Quãng đường</span>
        <strong>{{ distance.toFixed(1) }}m</strong>
      </div>

      <div>
        <span>Vận tốc cuối</span>
        <strong>{{ finalVelocity.toFixed(1) }}m/s</strong>
      </div>

      <div>
        <span>Sai số</span>
        <strong>{{ error.toFixed(1) }}m</strong>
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

.track {
  position: relative;
  height: 300px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.3);
  background:
    linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px),
    rgba(2, 6, 23, 0.48);
  background-size: 10% 100%;
}

.target {
  position: absolute;
  bottom: 34px;
  transform: translateX(-50%);
  padding: 10px 14px;
  border-radius: 14px;
  background: rgba(34, 197, 94, 0.18);
  border: 1px solid rgba(34, 197, 94, 0.65);
  color: #bbf7d0;
  font-weight: 900;
}

.robot {
  position: absolute;
  bottom: 92px;
  transform: translateX(-50%);
  font-size: 48px;
  transition: left 1s ease;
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

.run {
  width: fit-content;
  cursor: pointer;
  border: 0;
  border-radius: 999px;
  padding: 12px 18px;
  background: #2563eb;
  color: white;
  font-weight: 900;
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
  font-size: 24px;
}

@media (max-width: 760px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}
</style>