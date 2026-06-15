<script setup lang="ts">
import { missions } from "../data/missions";
import MissionCard from "../components/MissionCard.vue";
</script>

<template>
  <main class="home">
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow">Physics Lab Rescue 11</p>

        <h1>Sửa lỗi thí nghiệm để hiểu Vật lý</h1>

        <p class="description">
          Một phòng thí nghiệm mô phỏng nơi học sinh quan sát lỗi, thao tác sửa,
          nhận phản hồi tức thời và tự rút ra nguyên lý Vật lý 11.
        </p>

        <div class="hero-actions">
          <a href="#missions" class="primary-action">Bắt đầu nhiệm vụ</a>
          <span class="secondary-note">6 mô phỏng tương tác</span>
        </div>
      </div>

      <div class="hero-preview">
        <div class="preview-card main-card">
          <span class="preview-label">Lab status</span>
          <strong>Mạch điện đang hở</strong>
          <div class="mini-circuit">
            <span></span>
            <span class="gap"></span>
            <span></span>
          </div>
          <p>Hãy thao tác để sửa lỗi.</p>
        </div>

        <div class="floating-card top">
          Dòng điện
        </div>

        <div class="floating-card bottom">
        Cơ học & điện học
        </div>
      </div>
    </section>

    <section id="missions" class="mission-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Mission board</p>
          <h2>Chọn thí nghiệm cần giải cứu</h2>
        </div>

        <p>
          Mỗi nhiệm vụ gắn với một tình huống lỗi và một kiến thức Vật lý cụ thể.
        </p>
      </div>

      <div class="mission-list">
        <MissionCard
          v-for="mission in missions"
          :key="mission.id"
          :mission="mission"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.home {
  max-width: 1180px;
  margin: 0 auto;
  padding: 40px 20px 64px;
}

.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: center;
  min-height: 520px;
  padding: 42px;
  border-radius: 34px;
  background:
    linear-gradient(135deg, rgba(15, 23, 42, 0.86), rgba(30, 41, 59, 0.72)),
    radial-gradient(circle at top right, rgba(56, 189, 248, 0.22), transparent 28rem);
  border: 1px solid rgba(148, 163, 184, 0.22);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: linear-gradient(to bottom, black, transparent);
  pointer-events: none;
}

.hero-content,
.hero-preview {
  position: relative;
  z-index: 1;
}

.eyebrow {
  margin: 0 0 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 13px;
  font-weight: 900;
  color: #38bdf8;
}

h1 {
  max-width: 740px;
  margin: 0;
  font-size: clamp(42px, 7vw, 76px);
  line-height: 0.96;
  letter-spacing: -0.06em;
  color: #f8fafc;
}

.description {
  max-width: 680px;
  margin: 24px 0 0;
  color: #cbd5e1;
  line-height: 1.8;
  font-size: 17px;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  margin-top: 34px;
}

.primary-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 18px;
  border-radius: 999px;
  background: #38bdf8;
  color: #020617;
  text-decoration: none;
  font-weight: 900;
  box-shadow: 0 16px 36px rgba(56, 189, 248, 0.25);
}

.secondary-note {
  color: #94a3b8;
  font-weight: 700;
}

.hero-preview {
  min-height: 360px;
}

.preview-card {
  border-radius: 28px;
  background: rgba(248, 250, 252, 0.92);
  color: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
}

.main-card {
  padding: 28px;
}

.preview-label {
  display: block;
  margin-bottom: 10px;
  color: #2563eb;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-weight: 900;
}

.main-card strong {
  display: block;
  font-size: 28px;
  letter-spacing: -0.04em;
}

.main-card p {
  color: #475569;
  margin-bottom: 0;
}

.mini-circuit {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 30px 0;
}

.mini-circuit span {
  display: block;
  height: 8px;
  flex: 1;
  border-radius: 999px;
  background: #2563eb;
}

.mini-circuit .gap {
  width: 48px;
  height: 48px;
  flex: none;
  border-radius: 50%;
  background: #fee2e2;
  border: 4px solid #dc2626;
}

.floating-card {
  position: absolute;
  padding: 16px 18px;
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.86);
  border: 1px solid rgba(148, 163, 184, 0.26);
  color: #e2e8f0;
  font-weight: 900;
  backdrop-filter: blur(16px);
}

.floating-card.top {
  right: 0;
  top: -28px;
}

.floating-card.bottom {
  left: -24px;
  bottom: 12px;
}

.mission-section {
  margin-top: 34px;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: end;
  margin-bottom: 20px;
}

.section-heading h2 {
  margin: 0;
  color: #f8fafc;
  font-size: 32px;
  letter-spacing: -0.04em;
}

.section-heading > p {
  max-width: 420px;
  margin: 0;
  color: #94a3b8;
  line-height: 1.7;
}

.mission-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 28px;
  }

  .section-heading {
    display: block;
  }

  .section-heading > p {
    margin-top: 10px;
  }

  .mission-list {
    grid-template-columns: 1fr;
  }
}
</style>