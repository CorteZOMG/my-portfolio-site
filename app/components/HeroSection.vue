<template>
  <section class="section hero-section">
    <div class="container hero-container">
      <div class="hero-content">
        <h1 class="hero-title">{{ $t('about.title') }}</h1>
        <p class="hero-description">{{ $t('about.description') }}</p>
      </div>
      <div class="hero-visual">
        <div class="photo-wrapper" :class="{ 'is-loaded': isLoaded, 'is-error': hasError }">
          <img 
            ref="photoRef"
            src="/images/pfp.png"
            alt="Me" 
            class="hero-photo" 
            @load="onImageLoad"
            @error="hasError = true"
          />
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
  flex: 0 0 250px;
}

.photo-wrapper {
  width: 250px;
  height: 250px;
  border-radius: 100%;
  background-color: var(--border-color);
  overflow: hidden;
  position: relative;
}

.hero-photo {
  width: 100%;
  height: 100%;
  border-radius: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.photo-wrapper.is-loaded {
  background-color: transparent;
}

.photo-wrapper.is-loaded .hero-photo {
  opacity: 1;
}

.photo-wrapper.is-error .hero-photo {
  display: none; 
}

@media (max-width: 768px) {
  .hero-container {
    flex-direction: column-reverse;
  }
}
</style>
