<template>
  <section class="section hero-section">
    <div class="container hero-container">
      <div class="hero-content">
        <h1 class="hero-title text-gradient">{{ $t('about.title') }}</h1>
        <p class="hero-description">{{ $t('about.description') }}</p>
      </div>
      <div class="hero-visual">
        <div class="photo-skeleton">
          <!-- Placeholder for user's photo -->
          <div class="skeleton-pulse"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  min-height: calc(100vh - 80px); /* Adjust for header */
  display: flex;
  align-items: center;
}

.hero-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4rem;
}

.hero-content {
  flex: 1;
}

.hero-title {
  font-size: clamp(3rem, 5vw, 5rem);
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.hero-description {
  font-size: 1.25rem;
  color: var(--text-secondary);
  line-height: 1.8;
  max-width: 600px;
}

.hero-visual {
  flex: 1;
  display: flex;
  justify-content: center;
}

.photo-skeleton {
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(99, 102, 241, 0.1);
}

.photo-skeleton::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.05),
    transparent
  );
  animation: loading 1.5s infinite;
}

@keyframes loading {
  100% {
    left: 200%;
  }
}

@media (max-width: 768px) {
  .hero-container {
    flex-direction: column-reverse;
    text-align: center;
  }
  
  .hero-description {
    margin: 0 auto;
  }
  
  .photo-skeleton {
    width: 250px;
    height: 250px;
  }
}
</style>
