<script setup lang="ts">
defineProps<{
  chargeLevel: number;
  mode: "open" | "charging" | "discharging";
}>();

const emit = defineEmits<{
  setMode: [mode: "open" | "charging" | "discharging"];
}>();
</script>

<template>
  <section class="experiment-card">
    <div class="lab-header">
      <div>
        <h2>Tụ điện không tích điện</h2>
        <p>Chuyển công tắc sang chế độ nạp để nối tụ với nguồn điện.</p>
      </div>

      <span class="status" :class="{ active: chargeLevel >= 80 }">
        {{ chargeLevel >= 80 ? "Tụ đã tích điện" : "Chưa đủ điện tích" }}
      </span>
    </div>

    <svg viewBox="0 0 760 360" class="svg">
      <rect width="760" height="360" rx="24" fill="#f8fafc" />

      <path
        d="M 130 180 L 300 180 M 380 180 L 560 180 L 560 270 L 130 270 L 130 180"
        fill="none"
        stroke="#334155"
        stroke-width="8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <path
        v-if="mode === 'charging'"
        d="M 130 180 L 300 180 M 380 180 L 560 180 L 560 270 L 130 270 L 130 180"
        fill="none"
        stroke="#38bdf8"
        stroke-width="5"
        stroke-dasharray="16 12"
        stroke-linecap="round"
        stroke-linejoin="round"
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

      <line x1="325" y1="125" x2="325" y2="235" stroke="#9333ea" stroke-width="10" stroke-linecap="round" />
      <line x1="360" y1="125" x2="360" y2="235" stroke="#9333ea" stroke-width="10" stroke-linecap="round" />

      <rect
        x="305"
        :y="235 - chargeLevel"
        width="75"
        :height="chargeLevel"
        rx="8"
        fill="rgba(147, 51, 234, 0.32)"
      />

      <text x="342" y="285" text-anchor="middle" class="label">Tụ điện</text>

      <rect x="500" y="115" width="80" height="150" rx="14" fill="white" stroke="#64748b" stroke-width="4" />
      <rect
        x="515"
        :y="245 - chargeLevel * 1.25"
        width="50"
        :height="chargeLevel * 1.25"
        rx="8"
        fill="#22c55e"
      />
      <text x="540" y="300" text-anchor="middle" class="label">
        {{ chargeLevel }}%
      </text>

      <text x="380" y="330" text-anchor="middle" class="result">
        {{
          mode === "charging"
            ? "Tụ đang được nạp điện"
            : mode === "discharging"
              ? "Tụ đang xả điện"
              : "Công tắc đang ngắt"
        }}
      </text>
    </svg>

    <div class="switch-board">
      <button
        :class="{ active: mode === 'open' }"
        @click="emit('setMode', 'open')"
      >
        Ngắt mạch
      </button>

      <button
        :class="{ active: mode === 'charging' }"
        @click="emit('setMode', 'charging')"
      >
        Nạp điện
      </button>

      <button
        :class="{ active: mode === 'discharging' }"
        @click="emit('setMode', 'discharging')"
      >
        Xả điện
      </button>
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
  min-width: 680px;
  border-radius: 20px;
}

.label,
.result {
  font-weight: 900;
  fill: #0f172a;
}

.label {
  font-size: 18px;
}

.result {
  font-size: 18px;
  fill: #334155;
}

.switch-board {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
}

button {
  padding: 12px 16px;
  border: none;
  border-radius: 999px;
  background: #e2e8f0;
  color: #0f172a;
  font-weight: 900;
  cursor: pointer;
}

button.active {
  background: #38bdf8;
}

.current-flow {
  animation: flow 0.8s linear infinite;
}

@keyframes flow {
  from {
    stroke-dashoffset: 60;
  }

  to {
    stroke-dashoffset: 0;
  }
}
</style>