<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  screenPosition: number;
}>();

const emit = defineEmits<{
  updateScreenPosition: [value: number];
}>();

const isFocused = computed(() => {
  return props.screenPosition >= 62 && props.screenPosition <= 72;
});

const screenX = computed(() => {
  return 270 + props.screenPosition * 5;
});
</script>

<template>
  <section class="experiment-card">
    <div class="lab-header">
      <div>
        <h2>Ảnh qua thấu kính bị mờ</h2>
        <p>Kéo màn chắn để tìm vị trí ảnh rõ sau thấu kính hội tụ.</p>
      </div>

      <span class="status" :class="{ active: isFocused }">
        {{ isFocused ? "Ảnh rõ" : "Ảnh mờ" }}
      </span>
    </div>

    <svg viewBox="0 0 840 400" class="svg">
      <rect width="840" height="400" rx="24" fill="#f8fafc" />

      <line x1="70" y1="210" x2="780" y2="210" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="12 10" />

      <line x1="150" y1="210" x2="150" y2="120" stroke="#dc2626" stroke-width="8" stroke-linecap="round" />
      <polygon points="150,105 130,135 170,135" fill="#dc2626" />
      <text x="150" y="260" text-anchor="middle" class="label">Vật</text>

      <path
        d="M 395 95 C 350 150, 350 270, 395 325 C 440 270, 440 150, 395 95"
        fill="#dbeafe"
        stroke="#2563eb"
        stroke-width="5"
      />
      <line x1="395" y1="95" x2="395" y2="325" stroke="#1d4ed8" stroke-width="3" />
      <text x="395" y="365" text-anchor="middle" class="label">Thấu kính</text>

      <line x1="150" y1="120" x2="395" y2="120" stroke="#f59e0b" stroke-width="4" />
      <line x1="395" y1="120" x2="665" y2="255" stroke="#f59e0b" stroke-width="4" />
      <line x1="150" y1="120" x2="395" y2="210" stroke="#f59e0b" stroke-width="4" />
      <line x1="395" y1="210" x2="665" y2="255" stroke="#f59e0b" stroke-width="4" />

      <g :transform="`translate(${screenX}, 0)`" class="screen">
        <rect
          x="0"
          y="90"
          width="24"
          height="240"
          rx="8"
          :fill="isFocused ? '#dcfce7' : '#fee2e2'"
          :stroke="isFocused ? '#16a34a' : '#dc2626'"
          stroke-width="5"
        />

        <ellipse
          cx="12"
          cy="255"
          :rx="isFocused ? 12 : 34"
          :ry="isFocused ? 28 : 44"
          :fill="isFocused ? '#22c55e' : 'rgba(220, 38, 38, 0.35)'"
        />
      </g>

      <text x="420" y="48" text-anchor="middle" :class="isFocused ? 'success' : 'warn'">
        {{
          isFocused
            ? "Ảnh đã rõ trên màn chắn"
            : "Kéo màn chắn để tìm vị trí ảnh thật"
        }}
      </text>
    </svg>

    <div class="control-panel">
      <label for="screen">Kéo màn chắn</label>

      <input
        id="screen"
        type="range"
        min="0"
        max="100"
        step="1"
        :value="screenPosition"
        @input="
          emit(
            'updateScreenPosition',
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

.label {
  font-size: 18px;
  font-weight: 900;
  fill: #0f172a;
}

.success,
.warn {
  font-size: 20px;
  font-weight: 900;
}

.success {
  fill: #16a34a;
}

.warn {
  fill: #dc2626;
}

.screen {
  transition: transform 0.15s ease;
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