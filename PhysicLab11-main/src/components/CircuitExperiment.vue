<script setup lang="ts">
defineProps<{
  wireConnected: boolean;
  isSwitchClosed: boolean;
}>();

const emit = defineEmits<{
  connectWire: [];
  removeWire: [];
  toggleSwitch: [];
}>();

function allowDrop(event: DragEvent) {
  event.preventDefault();
}
</script>

<template>
  <section class="experiment-card">
    <div class="lab-header">
      <div>
        <h2>Mạch điện không sáng</h2>
        <p>Kéo dây dẫn vào đoạn mạch bị hở, sau đó đóng công tắc.</p>
      </div>

      <span class="status" :class="{ active: wireConnected && isSwitchClosed }">
        {{ wireConnected && isSwitchClosed ? "Mạch kín" : "Mạch hở" }}
      </span>
    </div>

    <div class="workbench">
      <div class="toolbox">
        <h3>Khay dụng cụ</h3>

        <div class="tool wire-tool" draggable="true">
          Dây dẫn
        </div>

        <button v-if="wireConnected" class="small-button" @click="emit('removeWire')">
          Tháo dây
        </button>
      </div>

      <svg viewBox="0 0 760 360" class="svg">
        <rect width="760" height="360" rx="24" fill="#f8fafc" />

        <path
          d="M 130 180 L 260 180"
          stroke="#334155"
          stroke-width="8"
          stroke-linecap="round"
        />

        <path
          v-if="wireConnected"
          d="M 260 180 L 365 180"
          :stroke="wireConnected && isSwitchClosed ? '#38bdf8' : '#334155'"
          stroke-width="8"
          stroke-linecap="round"
          :stroke-dasharray="wireConnected && isSwitchClosed ? '16 12' : undefined"
          class="current-flow"
        />

        <g
          v-else
          class="drop-zone"
          @dragover="allowDrop"
          @drop="emit('connectWire')"
          @click="emit('connectWire')"
        >
          <rect
            x="250"
            y="145"
            width="130"
            height="70"
            rx="16"
            fill="#fee2e2"
            stroke="#dc2626"
            stroke-width="4"
            stroke-dasharray="10 8"
          />
          <text x="315" y="185" text-anchor="middle" class="drop-text">
            Thả dây vào đây
          </text>
        </g>

        <path
          d="M 365 180 L 510 180 L 510 270 L 130 270 L 130 180"
          :stroke="wireConnected && isSwitchClosed ? '#38bdf8' : '#334155'"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
          :stroke-dasharray="wireConnected && isSwitchClosed ? '16 12' : undefined"
          class="current-flow"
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
        <text x="130" y="205" text-anchor="middle" class="small">Nguồn</text>

        <g class="switch" @click="emit('toggleSwitch')">
          <circle cx="400" cy="180" r="10" fill="#334155" />
          <circle cx="465" cy="180" r="10" fill="#334155" />

          <line
            v-if="!isSwitchClosed"
            x1="400"
            y1="180"
            x2="455"
            y2="140"
            stroke="#dc2626"
            stroke-width="8"
            stroke-linecap="round"
          />

          <line
            v-else
            x1="400"
            y1="180"
            x2="465"
            y2="180"
            stroke="#16a34a"
            stroke-width="8"
            stroke-linecap="round"
          />

          <text x="432" y="125" text-anchor="middle" class="hint">
            Bấm công tắc
          </text>
        </g>

        <circle
          cx="510"
          cy="180"
          r="48"
          :fill="wireConnected && isSwitchClosed ? '#fef08a' : '#f8fafc'"
          :stroke="wireConnected && isSwitchClosed ? '#eab308' : '#64748b'"
          stroke-width="5"
        />

        <path
          d="M 490 180 Q 510 150 530 180 Q 510 210 490 180"
          fill="none"
          :stroke="wireConnected && isSwitchClosed ? '#ca8a04' : '#94a3b8'"
          stroke-width="4"
        />

        <text x="510" y="255" text-anchor="middle" class="label">
          Bóng đèn
        </text>

        <text x="380" y="325" text-anchor="middle" class="result">
          {{
            wireConnected && isSwitchClosed
              ? "Dòng điện đã chạy qua bóng đèn"
              : "Mạch chưa kín nên đèn chưa sáng"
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

.tool {
  padding: 14px;
  border-radius: 14px;
  background: #0f172a;
  color: white;
  font-weight: 900;
  cursor: grab;
  text-align: center;
}

.small-button {
  margin-top: 12px;
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 12px;
  background: #e2e8f0;
  font-weight: 900;
  cursor: pointer;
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

.hint {
  font-size: 14px;
  font-weight: 900;
  fill: #2563eb;
}

.drop-text,
.result {
  font-size: 17px;
  font-weight: 900;
  fill: #334155;
}

.switch,
.drop-zone {
  cursor: pointer;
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