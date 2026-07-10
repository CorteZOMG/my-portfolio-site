<template>
  <section class="section skills-section">
    <div class="container">
      <div class="section-header text-center">
        <h2 class="text-gradient">{{ $t('skills.title') }}</h2>
        <p class="section-description">{{ $t('skills.description') }}</p>
      </div>

      <div class="skills-grid">
        <!-- We will just make 3 dummy cards for now -->
        <div class="skill-card glass-panel" v-for="i in 3" :key="i">
          <div class="skill-icon"></div>
          <h3>Skill Category {{ i }}</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-section {
  position: relative;
}

.skills-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--gradient-secondary);
  opacity: 0.05;
  z-index: -1;
  transform: skewY(-2deg);
}

.section-header {
  margin-bottom: 4rem;
}

.section-description {
  color: var(--text-secondary);
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.skill-card {
  padding: 2.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.1);
}

.skill-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: var(--gradient-primary);
  margin-bottom: 1.5rem;
  opacity: 0.8;
}

.skill-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.skill-card p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
}
</style>
