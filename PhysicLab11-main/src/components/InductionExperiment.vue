<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  magnetPosition: number;
  hasInducedCurrent: boolean;
}>();

const emit = defineEmits<{
  updateMagnetPosition: [value: number];
}>();

const magnetX = computed(() => 70 + props.magnetPosition * 5.5);

const isNearCoil = computed(() => {
  return props.magnetPosition >= 45 && props.magnetPosition <= 75;
});

const needleAngle = computed(() => {
  if (!isNearCoil.value) return 0;
  return props.magnetPosition < 60 ? -35 : 35;
});
</script>

<template>
  <section class="experiment-card">
    <div class="lab-header">
      <div>
        <h2>Không tạo được dòng điện cảm ứng</h2>
        <p>Kéo nam châm đi qua cuộn dây. Khi từ thông thay đổi, kim điện kế sẽ lệch.</p>
      </div>

      <span class="status" :class="{ active: hasInducedCurrent }">
        {{ hasInducedCurrent ? "Có dòng cảm ứng" : "Chưa có dòng cảm ứng" }}
      </span>
    </div>

    <svg viewBox="0 0 820 420" class="svg">
      <rect width="820" height="420" rx="24" fill="#f8fafc" />

      <line x1="70" y1="290" x2="750" y2="290" stroke="#cbd5e1" stroke-width="4" />

      <g>
        <rect
          x="380"
          y="145"
          width="140"
          height="120"
          rx="18"
          :fill="isNearCoil ? '#dbeafe' : '#eff6ff'"
          stroke="#2563eb"
          stroke-width="5"
        />

        <path
          d="M 405 170 C 445 130, 460 290, 500 250
             M 405 190 C 445 150, 460 310, 500 270
             M 405 210 C 445 170, 460 330, 500 290"
          fill="none"
          stroke="#1d4ed8"
          stroke-width="5"
          stroke-linecap="round"
        />

        <text x="450" y="320" text-anchor="middle" class="label">
          Cuộn dây
        </text>
      </g>

      <path
        d="M 450 265 L 450 350 L 650 350 L 650 285"
        fill="none"
        stroke="#334155"
        stroke-width="6"
        stroke-linecap="round"
      />

      <path
        v-if="isNearCoil"
        d="M 450 265 L 450 350 L 650 350 L 650 285"
        fill="none"
        stroke="#38bdf8"
        stroke-width="4"
        stroke-dasharray="14 10"
        stroke-linecap="round"
        class="current-flow"
      />

      <circle cx="650" cy="215" r="70" fill="white" stroke="#64748b" stroke-width="5" />
      <path d="M 605 230 A 50 50 0 0 1 695 230" fill="none" stroke="#cbd5e1" stroke-width="5" />
      <text x="650" y="185" text-anchor="middle" class="small">Điện kế</text>

      <line
        x1="650"
        y1="230"
        x2="650"
        y2="185"
        stroke="#dc2626"
        stroke-width="5"
        stroke-linecap="round"
        :transform="`rotate(${needleAngle}, 650, 230)`"
        class="needle"
      />
      <circle cx="650" cy="230" r="8" fill="#0f172a" />

      <g :transform="`translate(${magnetX}, 195)`" class="magnet">
        <rect
          x="-70"
          y="-38"
          width="140"
          height="76"
          rx="14"
          fill="#fee2e2"
          stroke="#dc2626"
          stroke-width="5"
        />
        <line x1="0" y1="-38" x2="0" y2="38" stroke="#dc2626" stroke-width="4" />
        <text x="-35" y="8" text-anchor="middle" class="magnet-text">N</text>
        <text x="35" y="8" text-anchor="middle" class="magnet-text">S</text>
      </g>

      <text x="410" y="385" text-anchor="middle" class="result">
        {{
          isNearCoil
            ? "Nam châm đi qua cuộn dây → kim điện kế lệch"
            : "Kéo nam châm vào vùng cuộn dây"
        }}
      </text>
    </svg>

    <div class="control-panel">
      <label for="magnet">Kéo nam châm</label>

      <input
        id="magnet"
        type="range"
        min="0"
        max="100"
        step="1"
        :value="magnetPosition"
        @input="
          emit(
            'updateMagnetPosition',
            Number(($event.target as HTMLInputElement).value)
          )
        "
      />
    </div>
  </section>
</template>

<style scoped>
.experiment-card {
  padding: 24px;
  border-radius: 24px;
  background: white;
  color: #0f172a;
  border: 1px solid #e2e8f0;
}

.lab-header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

h2 {
  margin: 0 0 8px;
}

p {
  margin: 0;
  color: #475569;
  line-height: 1.6;
}

.status {
  padding: 10px 14px;
  border-radius: 999px;
  background: #fee2e2;
  color: #991b1b;
  font-weight: 900;
  white-space: nowrap;
}

.status.active {
  background: #dcfce7;
  color: #166534;
}

.svg {
  width: 100%;
  min-width: 720px;
  border-radius: 20px;
}

.label,
.small,
.result {
  font-weight: 900;
  fill: #0f172a;
}

.label {
  font-size: 18px;
}

.small {
  font-size: 16px;
  fill: #475569;
}

.result {
  font-size: 18px;
  fill: #334155;
}

.magnet-text {
  font-size: 26px;
  font-weight: 900;
  fill: #991b1b;
}

.needle,
.magnet {
  transition: transform 0.2s ease;
}

.current-flow {
  animation: flow 0.8s linear infinite;
}

@keyframes flow {
  from {
    stroke-dashoffset: 40;
  }

  to {
    stroke-dashoffset: 0;
  }
}

.control-panel {
  margin-top: 20px;
  padding: 18px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

label {
  display: block;
  margin-bottom: 12px;
  font-weight: 900;
}

input[type="range"] {
  width: 100%;
}
</style>