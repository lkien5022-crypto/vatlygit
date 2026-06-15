<script setup lang="ts">
import type { Mission } from "../types/mission";

const props = defineProps<{
  mission: Mission;
}>();

function getIcon() {
  switch (props.mission.experimentType) {
    case "ohm-law":
      return "⚡";
    case "series-circuit":
      return "🔌";
    case "capacitor":
      return "🔋";
    case "coulomb-force":
      return "⊕";
    case "motion":
      return "🤖";
    case "newton-second-law":
      return "▣";
    default:
      return "🔬";
  }
}

function getDifficultyLabel() {
  switch (props.mission.difficulty) {
    case "easy":
      return "Dễ";
    case "medium":
      return "Trung bình";
    case "hard":
      return "Khó";
    default:
      return props.mission.difficulty;
  }
}
</script>

<template>
  <RouterLink
    class="card"
    :to="{ name: 'mission', params: { id: mission.id } }"
  >
    <div class="card-top">
      <div class="icon">{{ getIcon() }}</div>

      <span class="difficulty" :class="mission.difficulty">
        {{ getDifficultyLabel() }}
      </span>
    </div>

    <h2>{{ mission.title }}</h2>

    <p>{{ mission.scenario }}</p>

    <div class="footer">
      <span>{{ mission.knowledge }}</span>
      <strong>Vào lab →</strong>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  position: relative;
  display: block;
  min-height: 260px;
  padding: 24px;
  border-radius: 26px;
  background:
    linear-gradient(180deg, rgba(248, 250, 252, 0.96), rgba(226, 232, 240, 0.92));
  border: 1px solid rgba(255, 255, 255, 0.7);
  text-decoration: none;
  color: #0f172a;
  overflow: hidden;
  box-shadow: 0 18px 44px rgba(2, 6, 23, 0.18);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.card::after {
  content: "";
  position: absolute;
  width: 160px;
  height: 160px;
  right: -50px;
  top: -50px;
  border-radius: 50%;
  background: rgba(56, 189, 248, 0.2);
}

.card:hover {
  transform: translateY(-5px);
  border-color: rgba(56, 189, 248, 0.8);
  box-shadow: 0 24px 60px rgba(2, 6, 23, 0.28);
}

.card-top {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: center;
}

.icon {
  width: 52px;
  height: 52px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background: #0f172a;
  color: #f8fafc;
  font-size: 24px;
  font-weight: 900;
}

.difficulty {
  padding: 7px 11px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 900;
}

.difficulty.easy {
  background: #dcfce7;
  color: #166534;
}

.difficulty.medium {
  background: #fef3c7;
  color: #92400e;
}

.difficulty.hard {
  background: #fee2e2;
  color: #991b1b;
}

h2 {
  position: relative;
  z-index: 1;
  margin: 22px 0 12px;
  font-size: 25px;
  letter-spacing: -0.04em;
}

p {
  position: relative;
  z-index: 1;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

.footer {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: center;
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid #cbd5e1;
}

.footer span {
  color: #334155;
  font-size: 14px;
  font-weight: 800;
}

.footer strong {
  color: #2563eb;
  white-space: nowrap;
}
</style>