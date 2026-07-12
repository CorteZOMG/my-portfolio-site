<template>
  <section class="section hero-section">
    <div class="container hero-container">
      <div class="hero-content">
        <h1 class="hero-title">{{ $t('about.title') }}</h1>
        <p class="hero-description">{{ $t('about.description') }}</p>
      </div>
      <div class="hero-visual">
        <div class="photo-skeleton">
          <!-- Placeholder for user's photo -->
          <span class="skeleton-text">PHOTO</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding: 6rem 0;
}

.hero-container {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 4rem;
}

.hero-content {
  flex: 1;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  letter-spacing: -0.03em;
}

.hero-description {
  font-size: 1.1rem;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 600px;
}

.hero-visual {
  flex: 0 0 250px;
}

.photo-skeleton {
  width: 250px;
  height: 250px;
  background-color: var(--border-color);
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  justify-content: center;
}

.skeleton-text {
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: var(--text-secondary);
  text-transform: uppercase;
}

@media (max-width: 768px) {
  .hero-container {
    flex-direction: column-reverse;
  }
}
</style>
