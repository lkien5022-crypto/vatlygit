<script setup lang="ts">
defineProps<{
  ammeterPosition: "outside" | "parallel" | "series";
}>();

const emit = defineEmits<{
  setPosition: [position: "outside" | "parallel" | "series"];
}>();

function allowDrop(event: DragEvent) {
  event.preventDefault();
}
</script>

<template>
  <section class="experiment-card">
    <div class="lab-header">
      <div>
        <h2>Mắc ampe kế sai</h2>
        <p>Kéo ampe kế vào mạch. Muốn đo dòng điện qua bóng đèn thì phải mắc nối tiếp.</p>
      </div>

      <span class="status" :class="{ active: ammeterPosition === 'series' }">
        {{ ammeterPosition === "series" ? "Mắc đúng" : "Chưa đúng" }}
      </span>
    </div>

    <div class="workbench">
      <div class="toolbox">
        <h3>Dụng cụ đo</h3>

        <div
          class="ammeter-tool"
          draggable="true"
          @click="emit('setPosition', 'outside')"
        >
          A
          <span>Ampe kế</span>
        </div>
      </div>

      <svg viewBox="0 0 800 400" class="svg">
        <rect width="800" height="400" rx="24" fill="#f8fafc" />

        <path
          d="M 120 210 L 270 210 L 430 210 L 580 210 L 580 300 L 120 300 L 120 210"
          stroke="#334155"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />

        <path
          v-if="ammeterPosition === 'series'"
          d="M 120 210 L 270 210 L 430 210 L 580 210 L 580 300 L 120 300 L 120 210"
          stroke="#38bdf8"
          stroke-width="5"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-dasharray="16 12"
          fill="none"
          class="current-flow"
        />

        <rect
          x="70"
          y="160"
          width="100"
          height="100"
          rx="16"
          fill="#eff6ff"
          stroke="#2563eb"
          stroke-width="4"
        />
        <text x="120" y="200" text-anchor="middle" class="label">PIN</text>

        <circle
          cx="430"
          cy="210"
          r="48"
          fill="#fef9c3"
          stroke="#eab308"
          stroke-width="5"
        />
        <path
          d="M 410 210 Q 430 180 450 210 Q 430 240 410 210"
          fill="none"
          stroke="#ca8a04"
          stroke-width="4"
        />
        <text x="430" y="285" text-anchor="middle" class="label">Bóng đèn</text>

        <g
          @dragover="allowDrop"
          @drop="emit('setPosition', 'series')"
          @click="emit('setPosition', 'series')"
        >
          <rect
            x="215"
            y="150"
            width="120"
            height="120"
            rx="18"
            :fill="ammeterPosition === 'series' ? '#dcfce7' : '#f8fafc'"
            :stroke="ammeterPosition === 'series' ? '#16a34a' : '#94a3b8'"
            stroke-width="4"
            stroke-dasharray="10 8"
          />

          <text x="275" y="135" text-anchor="middle" class="hint">
            Vị trí nối tiếp
          </text>

          <circle
            v-if="ammeterPosition === 'series'"
            cx="275"
            cy="210"
            r="38"
            fill="#dcfce7"
            stroke="#16a34a"
            stroke-width="5"
          />
          <text
            v-if="ammeterPosition === 'series'"
            x="275"
            y="220"
            text-anchor="middle"
            class="a-text"
          >
            A
          </text>
        </g>

        <g
          @dragover="allowDrop"
          @drop="emit('setPosition', 'parallel')"
          @click="emit('setPosition', 'parallel')"
        >
          <rect
            x="490"
            y="60"
            width="150"
            height="120"
            rx="18"
            :fill="ammeterPosition === 'parallel' ? '#fee2e2' : '#f8fafc'"
            :stroke="ammeterPosition === 'parallel' ? '#dc2626' : '#94a3b8'"
            stroke-width="4"
            stroke-dasharray="10 8"
          />

          <text x="565" y="45" text-anchor="middle" class="hint">
            Vị trí song song
          </text>

          <path
            v-if="ammeterPosition === 'parallel'"
            d="M 430 160 L 430 100 L 565 100 L 565 210"
            stroke="#dc2626"
            stroke-width="6"
            stroke-linecap="round"
            stroke-dasharray="10 8"
            fill="none"
          />

          <circle
            v-if="ammeterPosition === 'parallel'"
            cx="565"
            cy="120"
            r="38"
            fill="#fee2e2"
            stroke="#dc2626"
            stroke-width="5"
          />
          <text
            v-if="ammeterPosition === 'parallel'"
            x="565"
            y="130"
            text-anchor="middle"
            class="a-text"
          >
            A
          </text>
        </g>

        <text x="400" y="350" text-anchor="middle" class="result">
          {{
            ammeterPosition === "series"
              ? "Ampe kế nằm trên đường đi của dòng điện → đúng"
              : "Hãy kéo ampe kế vào vị trí nối tiếp trong mạch"
          }}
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

.ammeter-tool {
  width: 90px;
  height: 90px;
  margin: 16px auto 0;
  border-radius: 50%;
  background: #0f172a;
  color: white;
  display: grid;
  place-items: center;
  font-size: 34px;
  font-weight: 900;
  cursor: grab;
}

.ammeter-tool span {
  display: block;
  font-size: 12px;
  margin-top: -20px;
  color: #cbd5e1;
}

.svg {
  width: 100%;
  min-width: 700px;
  border-radius: 20px;
}

.label,
.hint,
.result {
  font-weight: 900;
  fill: #0f172a;
}

.label {
  font-size: 18px;
}

.hint {
  font-size: 15px;
  fill: #2563eb;
}

.result {
  font-size: 18px;
  fill: #334155;
}

.a-text {
  font-size: 30px;
  font-weight: 900;
  fill: #0f172a;
}

.current-flow {
  animation: flow 0.9s linear infinite;
}

@keyframes flow {
  from {
    stroke-dashoffset: 60;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@media (max-width: 760px) {
  .workbench {
    grid-template-columns: 1fr;
  }
}
</style>