<script setup lang="ts">
const props = defineProps<{
  selectedResistance: number;
}>();

const emit = defineEmits<{
  selectResistance: [value: number];
}>();

const resistors = [
  { value: 20, label: "20Ω", note: "Quá nhỏ" },
  { value: 60, label: "60Ω", note: "Phù hợp" },
  { value: 120, label: "120Ω", note: "Quá lớn" }
];

function allowDrop(event: DragEvent) {
  event.preventDefault();
}

function current() {
  return 12 / props.selectedResistance;
}

function bulbText() {
  if (props.selectedResistance > 80) return "Sáng yếu";
  if (props.selectedResistance < 30) return "Quá sáng";
  return "Sáng bình thường";
}

function bulbOpacity() {
  if (props.selectedResistance > 80) return 0.25;
  if (props.selectedResistance < 30) return 1;
  return 0.75;
}
</script>

<template>
  <section class="experiment-card">
    <div class="lab-header">
      <div>
        <h2>Bóng đèn sáng yếu</h2>
        <p>Kéo một điện trở vào mạch. Chọn giá trị phù hợp để đèn sáng bình thường.</p>
      </div>

      <span class="status" :class="{ active: selectedResistance >= 30 && selectedResistance <= 80 }">
        R = {{ selectedResistance }}Ω
      </span>
    </div>

    <div class="workbench">
      <div class="toolbox">
        <h3>Điện trở có sẵn</h3>

        <div
          v-for="resistor in resistors"
          :key="resistor.value"
          class="tool"
          draggable="true"
          @click="emit('selectResistance', resistor.value)"
          @dragend="emit('selectResistance', resistor.value)"
        >
          <strong>{{ resistor.label }}</strong>
          <span>{{ resistor.note }}</span>
        </div>
      </div>

      <svg viewBox="0 0 760 360" class="svg">
        <rect width="760" height="360" rx="24" fill="#f8fafc" />

        <path
          d="M 130 180 L 270 180 L 390 180 L 510 180 L 510 270 L 130 270 L 130 180"
          stroke="#334155"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />

        <rect
          x="80"
          y="130"
          width="100"
          height="100"
          rx="16"
          fill="#eff6ff"
          stroke="#2563eb"
          stroke-width="4"
        />
        <text x="130" y="172" text-anchor="middle" class="label">PIN</text>
        <text x="130" y="205" text-anchor="middle" class="small">12V</text>

        <g @dragover="allowDrop" @drop="emit('selectResistance', 60)" class="resistor-slot">
          <rect
            x="260"
            y="125"
            width="140"
            height="110"
            rx="18"
            :fill="selectedResistance >= 30 && selectedResistance <= 80 ? '#dcfce7' : '#fee2e2'"
            :stroke="selectedResistance >= 30 && selectedResistance <= 80 ? '#16a34a' : '#dc2626'"
            stroke-width="5"
          />

          <path
            d="M 282 180 L 296 155 L 312 205 L 328 155 L 344 205 L 360 155 L 378 180"
            fill="none"
            stroke="#7e22ce"
            stroke-width="5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <text x="330" y="255" text-anchor="middle" class="label">
            {{ selectedResistance }}Ω
          </text>
        </g>

        <circle
          cx="510"
          cy="180"
          r="50"
          :fill="`rgba(254, 240, 138, ${bulbOpacity()})`"
          stroke="#eab308"
          stroke-width="5"
        />

        <path
          d="M 490 180 Q 510 150 530 180 Q 510 210 490 180"
          fill="none"
          stroke="#ca8a04"
          stroke-width="4"
        />

        <text x="510" y="255" text-anchor="middle" class="label">
          {{ bulbText() }}
        </text>

        <text x="380" y="325" text-anchor="middle" class="result">
          I = U / R = 12 / {{ selectedResistance }} ≈ {{ current().toFixed(2) }} A
        </text>
      </svg>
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

h2,
h3 {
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

.workbench {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 18px;
}

.toolbox {
  padding: 16px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.tool {
  display: grid;
  gap: 4px;
  padding: 14px;
  border-radius: 14px;
  background: #0f172a;
  color: white;
  cursor: grab;
  margin-bottom: 10px;
}

.tool span {
  color: #cbd5e1;
  font-size: 13px;
}

.svg {
  width: 100%;
  min-width: 680px;
  border-radius: 20px;
}

.label {
  font-size: 18px;
  font-weight: 900;
  fill: #0f172a;
}

.small {
  font-size: 14px;
  font-weight: 800;
  fill: #2563eb;
}

.result {
  font-size: 18px;
  font-weight: 900;
  fill: #334155;
}

.resistor-slot {
  cursor: pointer;
}

@media (max-width: 760px) {
  .workbench {
    grid-template-columns: 1fr;
  }
}
</style>