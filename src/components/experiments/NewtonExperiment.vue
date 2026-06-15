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

const force = ref(40);
const mass = ref(20);
const boxOffset = ref(0);
const hasPushed = ref(false);

const acceleration = computed(() => force.value / mass.value);

const completed = computed(() => {
  return hasPushed.value && acceleration.value >= 1.8 && acceleration.value <= 2.2;
});

const observation = computed(() => {
  if (!hasPushed.value) return "Vật cản chưa được đẩy.";
  if (completed.value) return "Vật cản di chuyển vừa đủ vào vùng cần đạt.";
  if (acceleration.value < 1.8) return "Vật cản di chuyển quá chậm.";
  return "Vật cản bị đẩy quá mạnh.";
});

const feedback = computed(() => {
  if (!hasPushed.value) return "Chọn lực và khối lượng rồi nhấn Đẩy vật.";
  if (completed.value) return "Đúng. Gia tốc đã nằm trong khoảng yêu cầu.";
  if (acceleration.value < 1.8) return "Tăng lực hoặc giảm khối lượng.";
  return "Giảm lực hoặc tăng khối lượng.";
});

function pushBox() {
  hasPushed.value = true;
  boxOffset.value = 0;

  setTimeout(() => {
    boxOffset.value = Math.min(acceleration.value * 90, 360);
    publishState();
  }, 80);
}

function publishState() {
  emit("update-state", {
    completed: completed.value,
    observation: observation.value,
    feedback: feedback.value,
    detail: `F = ${force.value}N, m = ${mass.value}kg, a = ${acceleration.value.toFixed(2)}m/s²`,
  });
}

watch([force, mass], () => {
  hasPushed.value = false;
  boxOffset.value = 0;
  publishState();
});

onMounted(publishState);
</script>

<template>
  <div class="experiment">
    <h2>Đẩy vật cản bằng định luật II Newton</h2>

    <div class="arena">
      <div class="force-arrow" :style="{ width: `${force * 4}px` }">
        F
      </div>

      <div class="box" :style="{ transform: `translateX(${boxOffset}px)` }">
        {{ mass }} kg
      </div>

 
    </div>

    <div class="controls">
      <label>
        Lực tác dụng F: {{ force }} N
        <input v-model.number="force" type="range" min="5" max="80" />
      </label>

      <label>
        Khối lượng m: {{ mass }} kg
        <input v-model.number="mass" type="range" min="5" max="50" />
      </label>
    </div>

    <button class="run" @click="pushBox">
      Đẩy vật
    </button>

    <div class="dashboard">
      <div>
        <span>Gia tốc</span>
        <strong>{{ acceleration.toFixed(2) }}m/s²</strong>
      </div>

      <div>
        <span>Mục tiêu</span>
        <strong>1.8–2.2</strong>
      </div>

      <div>
        <span>Trạng thái</span>
        <strong>{{ completed ? "Đạt" : "Chưa đạt" }}</strong>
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

.arena {
  position: relative;
  height: 300px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: rgba(2, 6, 23, 0.48);
}

.force-arrow {
  position: absolute;
  left: 28px;
  top: 128px;
  height: 28px;
  border-radius: 999px;
  background: #facc15;
  color: #111827;
  font-weight: 900;
  display: grid;
  place-items: center;
  transition: width 0.2s ease;
}

.box {
  position: absolute;
  left: 90px;
  bottom: 52px;
  width: 110px;
  height: 88px;
  border-radius: 18px;
  background: linear-gradient(135deg, #64748b, #334155);
  border: 1px solid #94a3b8;
  display: grid;
  place-items: center;
  font-weight: 900;
  transition: transform 0.8s ease;
}

.safe-zone {
  position: absolute;
  right: 80px;
  bottom: 42px;
  width: 150px;
  height: 108px;
  border-radius: 20px;
  border: 2px dashed rgba(34, 197, 94, 0.8);
  color: #bbf7d0;
  display: grid;
  place-items: center;
  text-align: center;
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