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

const voltage = ref(6);
const resistance = ref(12);
const fuseBlown = ref(false);

const current = computed(() => voltage.value / resistance.value);

const completed = computed(() => {
  return !fuseBlown.value && current.value >= 0.45 && current.value <= 0.55;
});

const bulbState = computed(() => {
  if (fuseBlown.value) return "broken";
  if (current.value > 0.85) return "danger";
  if (completed.value) return "safe";
  if (current.value < 0.45) return "weak";
  return "bright";
});

const observation = computed(() => {
  if (fuseBlown.value) return "Cầu chì đã bị đứt vì dòng điện quá lớn.";
  if (completed.value) return "Bóng đèn sáng ổn định, dòng điện nằm trong vùng an toàn.";
  if (current.value > 0.85) return "Bóng đèn sáng quá mạnh, có nguy cơ cháy.";
  if (current.value < 0.45) return "Bóng đèn còn sáng yếu vì dòng điện chưa đủ.";
  return "Bóng đèn hơi sáng quá mức, cần giảm dòng điện.";
});

const feedback = computed(() => {
  if (fuseBlown.value) return "Hãy nhấn thay cầu chì, sau đó tăng R hoặc giảm U.";
  if (completed.value) return "Đúng. Bạn đã cân bằng được mạch theo định luật Ohm.";
  if (current.value > 0.55) return "Dòng điện cao. Tăng R hoặc giảm U.";
  return "Dòng điện thấp. Giảm R hoặc tăng U.";
});

function blowFuseIfNeeded() {
  if (current.value > 1) {
    fuseBlown.value = true;
  }
}

function replaceFuse() {
  fuseBlown.value = false;
}

function publishState() {
  emit("update-state", {
    completed: completed.value,
    observation: observation.value,
    feedback: feedback.value,
    detail: `U = ${voltage.value}V, R = ${resistance.value}Ω, I = ${current.value.toFixed(2)}A`,
  });
}

watch([voltage, resistance, fuseBlown], () => {
  blowFuseIfNeeded();
  publishState();
});

onMounted(publishState);
</script>

<template>
  <div class="experiment">
    <h2>Điều chỉnh dòng điện an toàn</h2>

    <div class="visual">
      <div class="circuit">
        <div class="wire top"></div>
        <div class="wire bottom"></div>

        <div class="bulb" :class="bulbState">
          <div class="glow"></div>
          <span>{{ fuseBlown ? "Đứt cầu chì" : "Bóng đèn" }}</span>
        </div>

        <div class="battery">
          <span>+</span>
          <strong>{{ voltage }}V</strong>
          <span>-</span>
        </div>

        <div class="resistor">
          R = {{ resistance }}Ω
        </div>
      </div>

      <div class="meter">
        <span>Ampe kế</span>
        <strong>{{ current.toFixed(2) }} A</strong>

        <div class="meter-bar">
          <div
            class="meter-fill"
            :style="{ width: `${Math.min(current * 100, 100)}%` }"
          ></div>
        </div>
      </div>
    </div>

    <div class="controls">
      <label>
        Hiệu điện thế U: {{ voltage }} V
        <input v-model.number="voltage" type="range" min="1" max="12" />
      </label>

      <label>
        Điện trở R: {{ resistance }} Ω
        <input v-model.number="resistance" type="range" min="5" max="40" />
      </label>

      <button v-if="fuseBlown" class="repair" @click="replaceFuse">
        Thay cầu chì
      </button>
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
  color: #f8fafc;
}

.visual {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 20px;
  align-items: stretch;
}

.circuit {
  position: relative;
  min-height: 320px;
  border-radius: 24px;
  background: rgba(2, 6, 23, 0.48);
  border: 1px solid rgba(148, 163, 184, 0.28);
  overflow: hidden;
}

.wire {
  position: absolute;
  left: 10%;
  right: 10%;
  height: 5px;
  background: #475569;
  border-radius: 999px;
}

.wire.top {
  top: 72px;
}

.wire.bottom {
  bottom: 72px;
}

.bulb {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 150px;
  height: 150px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  display: grid;
  place-items: center;
  text-align: center;
  border: 2px solid #64748b;
  background: rgba(15, 23, 42, 0.85);
}

.glow {
  position: absolute;
  inset: 22px;
  border-radius: 50%;
  background: #475569;
  transition: 0.2s ease;
}

.bulb span {
  position: relative;
  z-index: 1;
  font-weight: 900;
  color: #f8fafc;
}

.bulb.weak .glow {
  background: #fef3c7;
  box-shadow: 0 0 24px rgba(250, 204, 21, 0.2);
}

.bulb.safe .glow {
  background: #fde68a;
  box-shadow: 0 0 80px rgba(250, 204, 21, 0.68);
}

.bulb.bright .glow {
  background: #facc15;
  box-shadow: 0 0 110px rgba(250, 204, 21, 0.9);
}

.bulb.danger .glow {
  background: #fb923c;
  box-shadow: 0 0 130px rgba(239, 68, 68, 0.95);
}

.bulb.broken .glow {
  background: #1f2937;
  box-shadow: none;
}

.battery,
.resistor {
  position: absolute;
  padding: 12px 16px;
  border-radius: 16px;
  background: rgba(30, 41, 59, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.28);
  font-weight: 900;
}

.battery {
  left: 8%;
  top: 116px;
  display: grid;
  gap: 4px;
  color: #38bdf8;
}

.resistor {
  right: 8%;
  top: 136px;
  color: #facc15;
}

.meter {
  padding: 22px;
  border-radius: 22px;
  background: rgba(30, 41, 59, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.24);
}

.meter span {
  display: block;
  color: #94a3b8;
  margin-bottom: 10px;
  font-weight: 800;
}

.meter strong {
  color: #38bdf8;
  font-size: 34px;
}

.meter-bar {
  margin-top: 18px;
  height: 14px;
  border-radius: 999px;
  background: #0f172a;
  overflow: hidden;
}

.meter-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #22c55e, #facc15, #ef4444);
  transition: width 0.2s ease;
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

input {
  width: 100%;
}

.repair {
  width: fit-content;
  border: 0;
  border-radius: 999px;
  padding: 12px 16px;
  background: #f97316;
  color: #fff7ed;
  font-weight: 900;
  cursor: pointer;
}

@media (max-width: 760px) {
  .visual {
    grid-template-columns: 1fr;
  }
}
</style>

