<template>
  <div>
    <HeroSection />

    <section class="section skills-section">
      <div class="container">
        <h2 class="text-gradient">{{ $t('skills.title') }}</h2>
        <p>{{ $t('skills.description') }}</p>
      </div>
    </section>

    <section class="section projects-section">
      <div class="container">
        <h2 class="text-gradient">{{ $t('projects.title') }}</h2>
        <p>{{ $t('projects.description') }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
h2 {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 2rem;
}

.subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}
</style>
