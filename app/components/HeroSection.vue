<template>
  <section class="section hero-section">
    <div class="container hero-container">
      <div class="hero-content">
        <h1 class="hero-title">{{ $t('about.title') }}</h1>
        <p class="hero-description">{{ $t('about.description') }}</p>
      </div>
      <div class="hero-visual">
        <div class="id-card">
          <div class="id-card-photo" :class="{ 'is-loaded': isLoaded, 'is-error': hasError }">
            <img 
              ref="photoRef"
              src="/images/pfp.png"
              alt="Me" 
              @load="onImageLoad"
              @error="hasError = true"
            />
          </div>
          <div class="id-card-info">
            <h3 class="id-name">{{ $t('about.name') }}</h3>
            <p class="id-role">{{ $t('about.role') }}</p>
            <div class="id-divider"></div>
            <div class="id-contact">
              <a href="mailto:artem.luchak@gmail.com" class="id-link">
                <span class="icon">✉</span> artem.luchak@gmail.com
              </a>
              <a href="https://github.com/CorteZOMG" target="_blank" rel="noopener noreferrer" class="id-link">
                <span class="icon">⌨</span> GitHub Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isLoaded = ref(false)
const hasError = ref(false)
const photoRef = ref(null)

const onImageLoad = () => {
  isLoaded.value = true
}

onMounted(() => {
  if (photoRef.value && photoRef.value.complete) {
    onImageLoad()
  }
})
</script>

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
  white-space: pre-line;
}

.hero-visual {
  flex: 0 0 280px;
}

.id-card {
  width: 100%;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
}

.id-card-photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  background-color: var(--border-color);
  overflow: hidden;
}

.id-card-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.id-card-photo.is-loaded img {
  opacity: 1;
}

.id-card-photo.is-error img {
  display: none; 
}

.id-card-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.id-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
}

.id-role {
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.id-divider {
  width: 100%;
  height: 1px;
  background-color: var(--border-color);
  margin: 0.75rem 0;
}

.id-contact {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.id-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s ease;
  padding: 0.5rem;
  border-radius: 8px;
  margin: -0.5rem; /* Offset padding */
}

.id-link:hover {
  color: var(--text-primary);
  background-color: var(--bg-secondary);
}

.id-link .icon {
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .hero-container {
    flex-direction: column-reverse;
  }
}
</style>
