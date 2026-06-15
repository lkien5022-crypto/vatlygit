<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { missions } from "../data/missions";

import OhmExperiment from "../components/experiments/OhmExperiment.vue";
import SeriesCircuitExperiment from "../components/experiments/SeriesCircuitExperiment.vue";
import CapacitorExperiment from "../components/experiments/CapacitorExperiment.vue";
import CoulombExperiment from "../components/experiments/CoulombExperiment.vue";
import MotionExperiment from "../components/experiments/MotionExperiment.vue";
import NewtonExperiment from "../components/experiments/NewtonExperiment.vue";
import SummaryPanel from "../components/SummaryPanel.vue";

type ExperimentState = {
  completed: boolean;
  observation: string;
  feedback: string;
  detail: string;
};

const route = useRoute();

const mission = computed(() => {
  return missions.find((item) => item.id === route.params.id);
});

const experimentMap = {
  "ohm-law": OhmExperiment,
  "series-circuit": SeriesCircuitExperiment,
  capacitor: CapacitorExperiment,
  "coulomb-force": CoulombExperiment,
  motion: MotionExperiment,
  "newton-second-law": NewtonExperiment,
};

const experimentComponent = computed(() => {
  if (!mission.value) return null;
  return experimentMap[mission.value.experimentType];
});

const experimentKey = computed(() => String(route.params.id));

const experimentState = ref<ExperimentState>({
  completed: false,
  observation: "Hãy bắt đầu thao tác với mô phỏng.",
  feedback: "Chưa có kết quả kiểm tra.",
  detail: "",
});

const wrongActions = ref(0);
const startedAt = ref(Date.now());
const completedAt = ref<number | null>(null);

const isCompleted = computed(() => experimentState.value.completed);

const completedTime = computed(() => {
  if (!completedAt.value) return 0;
  return Math.round((completedAt.value - startedAt.value) / 1000);
});

function updateExperimentState(state: ExperimentState) {
  experimentState.value = state;

  if (state.completed && !completedAt.value) {
    completedAt.value = Date.now();
  }
}

function checkExperiment() {
  if (!isCompleted.value) {
    wrongActions.value++;
  }

  if (isCompleted.value && !completedAt.value) {
    completedAt.value = Date.now();
  }
}

function resetMission() {
  experimentState.value = {
    completed: false,
    observation: "Hãy bắt đầu thao tác với mô phỏng.",
    feedback: "Chưa có kết quả kiểm tra.",
    detail: "",
  };

  wrongActions.value = 0;
  startedAt.value = Date.now();
  completedAt.value = null;
}

watch(
  () => route.params.id,
  () => {
    resetMission();
  }
);
</script>

<template>
  <main v-if="mission" class="mission-page">
    <RouterLink to="/" class="back-link">
      ← Quay lại danh sách nhiệm vụ
    </RouterLink>

    <header class="hero">
      <div class="hero-content">
        <p class="label">Nhiệm vụ thí nghiệm</p>

        <h1>{{ mission.title }}</h1>

        <p class="scenario">{{ mission.scenario }}</p>

        <div class="meta">
          <span>Lớp {{ mission.grade }}</span>
          <span>Kiến thức: {{ mission.knowledge }}</span>
          <span>Độ khó: {{ mission.difficulty }}</span>
          <span>Công thức: {{ mission.formula }}</span>
        </div>
      </div>

      <div class="status-card" :class="{ completed: isCompleted }">
        <span>Trạng thái</span>
        <strong>{{ isCompleted ? "Đã hoàn thành" : "Đang xử lý" }}</strong>
        <p>{{ mission.objective }}</p>
      </div>
    </header>

    <div class="layout">
      <section class="experiment-shell">
        <component
          :is="experimentComponent"
          :key="experimentKey"
          @update-state="updateExperimentState"
        />
      </section>

      <aside class="side-panel">
        <section class="panel log">
          <h2>Nhật ký quan sát</h2>
          <p>{{ experimentState.observation }}</p>

          <div v-if="experimentState.detail" class="detail">
            {{ experimentState.detail }}
          </div>
        </section>

        <section class="panel feedback" :class="{ success: isCompleted }">
          <h2>Phản hồi</h2>
          <p>{{ experimentState.feedback }}</p>
        </section>

        <section class="panel objective">
          <h2>Mục tiêu</h2>
          <p>{{ mission.objective }}</p>
        </section>

        <div class="actions">
          <button class="check-button" @click="checkExperiment">
            Kiểm tra thí nghiệm
          </button>

          <button class="reset-button" @click="resetMission">
            Làm lại
          </button>
        </div>
      </aside>

      <section v-if="isCompleted" class="explanation">
        <h2>Giải thích kiến thức</h2>
        <p>{{ mission.explanation }}</p>
      </section>

      <SummaryPanel
        v-if="isCompleted"
        :mission="mission"
        :wrong-actions="wrongActions"
        :completed-time="completedTime"
      />
    </div>
  </main>

  <main v-else class="not-found">
    <h1>Không tìm thấy nhiệm vụ</h1>
    <RouterLink to="/">Quay lại trang chủ</RouterLink>
  </main>
</template>

<style scoped>
.mission-page,
.not-found {
  max-width: 1280px;
  margin: 0 auto;
  padding: 34px 20px 64px;
  color: #e5e7eb;
}

.back-link {
  display: inline-flex;
  width: fit-content;
  margin-bottom: 18px;
  padding: 10px 14px;
  border-radius: 999px;
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.24);
  font-weight: 800;
  text-decoration: none;
}

.back-link:hover {
  color: #f8fafc;
  border-color: rgba(56, 189, 248, 0.6);
}

.hero {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 22px;
  position: relative;
  padding: 32px;
  border-radius: 30px;
  background:
    linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.76)),
    radial-gradient(circle at top right, rgba(56, 189, 248, 0.2), transparent 26rem);
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
  margin-bottom: 22px;
  overflow: hidden;
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
  background-size: 30px 30px;
  mask-image: linear-gradient(to bottom, black, transparent);
  pointer-events: none;
}

.hero-content,
.status-card {
  position: relative;
  z-index: 1;
}

.label {
  margin: 0 0 10px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 13px;
  font-weight: 900;
  color: #38bdf8;
}

h1 {
  max-width: 820px;
  margin: 0 0 14px;
  color: #f8fafc;
  font-size: clamp(34px, 5vw, 58px);
  line-height: 1;
  letter-spacing: -0.06em;
}

.scenario {
  max-width: 820px;
  margin: 0;
  color: #cbd5e1;
  line-height: 1.75;
}

.meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 22px;
}

.meta span {
  padding: 9px 13px;
  border-radius: 999px;
  background: rgba(248, 250, 252, 0.08);
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.26);
  font-size: 14px;
  font-weight: 800;
}

.status-card {
  padding: 22px;
  border-radius: 24px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.28);
}

.status-card.completed {
  border-color: rgba(34, 197, 94, 0.65);
  background: rgba(20, 83, 45, 0.28);
}

.status-card span {
  display: block;
  color: #94a3b8;
  font-weight: 800;
  margin-bottom: 8px;
}

.status-card strong {
  display: block;
  color: #f8fafc;
  font-size: 26px;
  margin-bottom: 12px;
}

.status-card p {
  color: #cbd5e1;
  line-height: 1.6;
  margin: 0;
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 20px;
  align-items: start;
}

.experiment-shell {
  min-height: 620px;
  padding: 24px;
  border-radius: 28px;
  background: rgba(15, 23, 42, 0.76);
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow: 0 18px 50px rgba(2, 6, 23, 0.22);
}

.side-panel {
  display: grid;
  gap: 16px;
  position: sticky;
  top: 20px;
}

.panel {
  padding: 22px;
  border-radius: 22px;
  box-shadow: 0 18px 50px rgba(2, 6, 23, 0.18);
}

.panel h2 {
  margin: 0 0 10px;
  font-size: 20px;
}

.panel p {
  margin: 0;
  line-height: 1.7;
}

.log {
  background: rgba(255, 247, 237, 0.96);
  color: #431407;
  border: 1px solid rgba(251, 146, 60, 0.35);
}

.detail {
  margin-top: 14px;
  padding: 12px;
  border-radius: 14px;
  background: rgba(124, 45, 18, 0.08);
  font-weight: 800;
}

.feedback {
  background: rgba(254, 242, 242, 0.96);
  color: #450a0a;
  border: 1px solid rgba(248, 113, 113, 0.35);
}

.feedback.success {
  background: rgba(240, 253, 244, 0.96);
  color: #052e16;
  border-color: rgba(34, 197, 94, 0.4);
}

.objective {
  background: rgba(238, 242, 255, 0.96);
  color: #1e1b4b;
  border: 1px solid rgba(129, 140, 248, 0.35);
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.check-button,
.reset-button {
  width: fit-content;
  padding: 13px 18px;
  border: none;
  border-radius: 999px;
  font-weight: 900;
  cursor: pointer;
}

.check-button {
  background: #38bdf8;
  color: #020617;
  box-shadow: 0 14px 34px rgba(56, 189, 248, 0.24);
}

.check-button:hover {
  background: #7dd3fc;
}

.reset-button {
  background: rgba(226, 232, 240, 0.92);
  color: #0f172a;
}

.reset-button:hover {
  background: #f8fafc;
}

.explanation {
  grid-column: 1 / -1;
  padding: 26px;
  border-radius: 24px;
  background: rgba(238, 242, 255, 0.96);
  color: #1e1b4b;
  border: 1px solid rgba(129, 140, 248, 0.35);
  box-shadow: 0 18px 50px rgba(2, 6, 23, 0.18);
}

.explanation h2 {
  margin-top: 0;
}

.explanation p {
  line-height: 1.8;
}

.not-found {
  text-align: center;
}

@media (max-width: 980px) {
  .hero,
  .layout {
    grid-template-columns: 1fr;
  }

  .side-panel {
    position: static;
  }
}
</style>