<template>
  <div>
    <section class="section hero-section">
      <div class="container text-center">
        <h1 class="text-gradient">{{ $t('about.title') }}</h1>
        <p class="subtitle">{{ $t('about.description') }}</p>
      </div>
    </section>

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
.hero-section {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-center {
  text-align: center;
}

h1 {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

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
