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

const q1 = ref(4);
const q2 = ref(-4);
const distance = ref(4);

const k = 2;
const safeForce = 2.2;

const force = computed(() => {
  return (k * Math.abs(q1.value * q2.value)) / (distance.value * distance.value);
});

const completed = computed(() => force.value <= safeForce);

const interaction = computed(() => {
  if (q1.value === 0 || q2.value === 0) return "Không đáng kể";
  return q1.value * q2.value > 0 ? "Đẩy nhau" : "Hút nhau";
});

const observation = computed(() => {
  if (completed.value) return "Lực điện đã giảm về vùng an toàn.";
  if (distance.value <= 4) return "Hai điện tích đang quá gần nhau nên lực điện lớn.";
  return "Lực điện vẫn còn mạnh do độ lớn điện tích cao.";
});

const feedback = computed(() => {
  if (completed.value) return "Đúng. Bạn đã giảm lực điện đủ an toàn.";
  return "Tăng khoảng cách hoặc giảm độ lớn q1, q2.";
});

const q2Left = computed(() => 12 + distance.value * 6);
const forceWidth = computed(() => Math.min(force.value * 65, 300));

function publishState() {
  emit("update-state", {
    completed: completed.value,
    observation: observation.value,
    feedback: feedback.value,
    detail: `q1 = ${q1.value}, q2 = ${q2.value}, r = ${distance.value}m, F = ${force.value.toFixed(2)} (${interaction.value})`,
  });
}

watch([q1, q2, distance], publishState);
onMounted(publishState);
</script>

<template>
  <div class="experiment">
    <h2>Ổn định lực điện Coulomb</h2>

    <div class="field">
      <div
        class="charge"
        :class="q1 >= 0 ? 'positive' : 'negative'"
        style="left: 12%"
      >
        {{ q1 >= 0 ? "+" : "-" }}
      </div>

      <div
        class="charge"
        :class="q2 >= 0 ? 'positive' : 'negative'"
        :style="{ left: `${q2Left}%` }"
      >
        {{ q2 >= 0 ? "+" : "-" }}
      </div>

      <div
        class="force-line"
        :class="{ safe: completed }"
        :style="{ width: `${forceWidth}px` }"
      ></div>

      <div class="interaction">
        {{ interaction }}
      </div>
    </div>

    <div class="controls">
      <label>
        Điện tích q1: {{ q1 }}
        <input v-model.number="q1" type="range" min="-5" max="5" step="1" />
      </label>

      <label>
        Điện tích q2: {{ q2 }}
        <input v-model.number="q2" type="range" min="-5" max="5" step="1" />
      </label>

      <label>
        Khoảng cách r: {{ distance }} m
        <input v-model.number="distance" type="range" min="2" max="12" step="1" />
      </label>
    </div>

    <div class="dashboard">
      <div>
        <span>Lực điện</span>
        <strong>{{ force.toFixed(2) }}</strong>
      </div>

      <div>
        <span>Giới hạn</span>
        <strong>{{ safeForce }}</strong>
      </div>

      <div>
        <span>Trạng thái</span>
        <strong>{{ completed ? "An toàn" : "Nhiễu mạnh" }}</strong>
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

.field {
  position: relative;
  height: 300px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.3);
  background:
    linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
    rgba(2, 6, 23, 0.48);
  background-size: 28px 28px;
}

.charge {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 76px;
  height: 76px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 34px;
  font-weight: 900;
  transition: left 0.25s ease;
  z-index: 2;
}

.positive {
  background: rgba(239, 68, 68, 0.22);
  border: 1px solid rgba(239, 68, 68, 0.8);
  color: #fecaca;
}

.negative {
  background: rgba(59, 130, 246, 0.22);
  border: 1px solid rgba(59, 130, 246, 0.8);
  color: #bfdbfe;
}

.force-line {
  position: absolute;
  left: 22%;
  top: 50%;
  height: 5px;
  background: #f97316;
  transform: translateY(-50%);
  transition: width 0.25s ease;
}

.force-line.safe {
  background: #22c55e;
}

.interaction {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(30, 41, 59, 0.92);
  color: #f8fafc;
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